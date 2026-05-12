"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  LOW_STOCK_THRESHOLD,
  buildInitialStock,
  stockMovementReasons,
} from "@/lib/admin-demo-data";
import { fetchAdminProducts, hasAdminApi, patchAdminStock } from "@/lib/admin-api";
import { products } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const selectClass = cn(
  "h-10 w-full min-w-[160px] rounded-lg border border-neutral-200 bg-white px-2.5 text-xs sm:text-sm",
  "outline-none focus:border-nova-700 focus:ring-2 focus:ring-nova-800/15",
);

const placeholderImg =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80";

type ApiStockRow = {
  variantId: string;
  productId: string;
  name: string;
  category: string;
  sku: string;
};

export function AdminStockTable() {
  const [mode, setMode] = useState<"loading" | "api" | "mock">("loading");
  const [apiRows, setApiRows] = useState<ApiStockRow[]>([]);
  const [stockApi, setStockApi] = useState<Record<string, number>>({});

  const [stockMock, setStockMock] = useState<Record<string, number>>(buildInitialStock);
  const [reasonById, setReasonById] = useState<Record<string, string>>({});
  const [deltaById, setDeltaById] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!hasAdminApi()) {
        if (!cancelled) setMode("mock");
        return;
      }
      const list = await fetchAdminProducts();
      if (cancelled) return;
      if (!list?.length) {
        setMode("mock");
        return;
      }
      const rows: ApiStockRow[] = [];
      const stock: Record<string, number> = {};
      for (const p of list) {
        for (const v of p.variants) {
          rows.push({
            variantId: v.id,
            productId: p.id,
            name: p.name,
            category: p.category,
            sku: v.sku,
          });
          stock[v.id] = v.stock;
        }
      }
      setApiRows(rows);
      setStockApi(stock);
      setMode("api");
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const productCount =
    mode === "api"
      ? new Set(apiRows.map((r) => r.productId)).size
      : products.length;

  const totalUnits = useMemo(() => {
    if (mode === "api") {
      return Object.values(stockApi).reduce((a, b) => a + b, 0);
    }
    return products.reduce((acc, p) => acc + (stockMock[p.id] ?? 0), 0);
  }, [mode, stockApi, stockMock]);

  const lowStock = useMemo(() => {
    if (mode === "api") {
      return apiRows.filter((r) => {
        const q = stockApi[r.variantId] ?? 0;
        return q > 0 && q <= LOW_STOCK_THRESHOLD;
      }).length;
    }
    return products.filter((p) => {
      const q = stockMock[p.id] ?? 0;
      return q > 0 && q <= LOW_STOCK_THRESHOLD;
    }).length;
  }, [mode, apiRows, stockApi, stockMock]);

  const outOfStock = useMemo(() => {
    if (mode === "api") {
      return apiRows.filter((r) => (stockApi[r.variantId] ?? 0) <= 0).length;
    }
    return products.filter((p) => (stockMock[p.id] ?? 0) <= 0).length;
  }, [mode, apiRows, stockApi, stockMock]);

  async function applyMovementApi(variantId: string) {
    const raw = deltaById[variantId] ?? "0";
    const delta = Number.parseInt(raw, 10);
    if (Number.isNaN(delta) || delta === 0) {
      setMessage("Indiquez une variation non nulle.");
      return;
    }
    const reason = reasonById[variantId] ?? "adjustment";
    const res = await patchAdminStock(variantId, delta);
    if (!res.ok) {
      setMessage(res.message || "Erreur API stock.");
      window.setTimeout(() => setMessage(null), 5000);
      return;
    }
    setStockApi((prev) => ({
      ...prev,
      [variantId]: res.data.quantity,
    }));
    setMessage(
      `API : ${stockMovementReasons.find((r) => r.value === reason)?.label ?? reason} (${delta > 0 ? "+" : ""}${delta}). Stock : ${res.data.quantity}.`,
    );
    setDeltaById((d) => ({ ...d, [variantId]: "" }));
    window.setTimeout(() => setMessage(null), 4000);
  }

  function applyMovementMock(productId: string) {
    const raw = deltaById[productId] ?? "0";
    const delta = Number.parseInt(raw, 10);
    if (Number.isNaN(delta) || delta === 0) {
      setMessage("Indiquez une variation non nulle.");
      return;
    }
    const reason = reasonById[productId] ?? "adjustment";
    setStockMock((prev) => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] ?? 0) + delta),
    }));
    setMessage(
      `Mouvement local (démo) : ${stockMovementReasons.find((r) => r.value === reason)?.label ?? reason} (${delta > 0 ? "+" : ""}${delta}).`,
    );
    setDeltaById((d) => ({ ...d, [productId]: "" }));
    window.setTimeout(() => setMessage(null), 4000);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Stock & inventaire
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          {mode === "loading"
            ? "Chargement…"
            : mode === "api"
              ? "Données catalogue via API — chaque ligne est une variante (SKU)."
              : "Données mock locales — API indisponible ou vide."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Références actives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{productCount}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Unités en stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{totalUnits.toLocaleString("fr-FR")}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-amber-200/80">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-amber-800">
              Stock bas (≤ {LOW_STOCK_THRESHOLD})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-amber-900">{lowStock}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-red-200/90">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-red-800">
              Ruptures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-900">{outOfStock}</p>
          </CardContent>
        </Card>
      </div>

      {message ? (
        <p className="rounded-xl bg-nova-surface px-4 py-3 text-sm text-neutral-800 ring-1 ring-nova-800/15">
          {message}
        </p>
      ) : null}

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Mouvements par article</CardTitle>
          <CardDescription>
            Raison + variation — en mode API, la mise à jour est persistée en base.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 sm:px-6">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                <th className="px-6 py-3 font-medium">Produit</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Raison</th>
                <th className="px-4 py-3 font-medium">Variation</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {mode === "api"
                ? apiRows.map((r) => {
                    const qty = stockApi[r.variantId] ?? 0;
                    const low = qty > 0 && qty <= LOW_STOCK_THRESHOLD;
                    const out = qty <= 0;
                    return (
                      <tr
                        key={r.variantId}
                        className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/80"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                              <Image
                                src={placeholderImg}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="44px"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-neutral-900">{r.name}</p>
                              <p className="text-xs text-neutral-500">
                                {r.category} · {r.sku}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold tabular-nums">{qty}</span>
                            {out ? (
                              <Badge className="bg-red-600 text-white hover:bg-red-600">
                                <AlertTriangle className="mr-1 size-3" />
                                Rupture
                              </Badge>
                            ) : low ? (
                              <Badge
                                variant="secondary"
                                className="border-amber-200 bg-amber-50 text-amber-900"
                              >
                                Alerte
                              </Badge>
                            ) : null}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            className={selectClass}
                            value={reasonById[r.variantId] ?? "receipt"}
                            onChange={(e) =>
                              setReasonById((x) => ({
                                ...x,
                                [r.variantId]: e.target.value,
                              }))
                            }
                            aria-label={`Raison pour ${r.name}`}
                          >
                            {stockMovementReasons.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <Input
                            type="number"
                            className="h-10 max-w-[100px]"
                            placeholder="+10"
                            value={deltaById[r.variantId] ?? ""}
                            onChange={(e) =>
                              setDeltaById((d) => ({
                                ...d,
                                [r.variantId]: e.target.value,
                              }))
                            }
                            aria-label={`Variation pour ${r.sku}`}
                          />
                        </td>
                        <td className="px-6 py-3 text-right">
                          <Button
                            type="button"
                            size="sm"
                            variant="teal"
                            onClick={() => applyMovementApi(r.variantId)}
                          >
                            Appliquer
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                : products.map((p) => {
                    const qty = stockMock[p.id] ?? 0;
                    const low = qty > 0 && qty <= LOW_STOCK_THRESHOLD;
                    const out = qty <= 0;
                    return (
                      <tr
                        key={p.id}
                        className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/80"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                              <Image
                                src={p.image}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="44px"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-medium text-neutral-900">{p.name}</p>
                              <p className="text-xs text-neutral-500">{p.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold tabular-nums">{qty}</span>
                            {out ? (
                              <Badge className="bg-red-600 text-white hover:bg-red-600">
                                <AlertTriangle className="mr-1 size-3" />
                                Rupture
                              </Badge>
                            ) : low ? (
                              <Badge
                                variant="secondary"
                                className="border-amber-200 bg-amber-50 text-amber-900"
                              >
                                Alerte
                              </Badge>
                            ) : null}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            className={selectClass}
                            value={reasonById[p.id] ?? "receipt"}
                            onChange={(e) =>
                              setReasonById((r) => ({ ...r, [p.id]: e.target.value }))
                            }
                            aria-label={`Raison pour ${p.name}`}
                          >
                            {stockMovementReasons.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <Input
                            type="number"
                            className="h-10 max-w-[100px]"
                            placeholder="+10"
                            value={deltaById[p.id] ?? ""}
                            onChange={(e) =>
                              setDeltaById((d) => ({ ...d, [p.id]: e.target.value }))
                            }
                            aria-label={`Variation stock pour ${p.name}`}
                          />
                        </td>
                        <td className="px-6 py-3 text-right">
                          <Button
                            type="button"
                            size="sm"
                            variant="teal"
                            onClick={() => applyMovementMock(p.id)}
                          >
                            Appliquer
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
