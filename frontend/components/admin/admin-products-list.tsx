"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  fetchAdminProducts,
  hasAdminApi,
  updateAdminProduct,
  type AdminProductRow,
} from "@/lib/admin-api";
import { productStatusLabels, type ProductStatusKey } from "@/lib/admin-demo-data";
import { formatPrice, cn } from "@/lib/utils";

const selectClass = cn(
  "h-9 rounded-lg border border-neutral-200 bg-white px-2 text-xs",
  "outline-none focus:border-nova-700 focus:ring-2 focus:ring-nova-800/15",
);

export function AdminProductsList() {
  const apiConfigured = hasAdminApi();
  const [rows, setRows] = useState<AdminProductRow[]>([]);
  const [loading, setLoading] = useState(apiConfigured);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!apiConfigured) return;

    let cancelled = false;

    void fetchAdminProducts().then((data) => {
      if (cancelled) return;
      if (data) setRows(data);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [apiConfigured]);

  async function reload() {
    if (!apiConfigured) return;
    setLoading(true);
    const data = await fetchAdminProducts();
    if (data) setRows(data);
    setLoading(false);
  }

  async function onStatusChange(id: string, status: ProductStatusKey) {
    const res = await updateAdminProduct(id, { status });
    if (!res.ok) {
      setMessage(res.message);
      return;
    }
    setRows((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p)),
    );
    setMessage("Statut mis à jour.");
    window.setTimeout(() => setMessage(null), 2500);
  }

  return (
    <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
        <div>
          <CardTitle>Catalogue en base</CardTitle>
          <CardDescription>Produits et variantes depuis GET /admin/products.</CardDescription>
        </div>
        <Button type="button" variant="secondary" size="sm" onClick={() => void reload()}>
          Actualiser
        </Button>
      </CardHeader>
      <CardContent className="overflow-x-auto px-0 sm:px-6">
        {message ? (
          <p className="mb-3 px-6 text-sm text-nova-900">{message}</p>
        ) : null}
        {loading ? (
          <p className="px-6 py-6 text-sm text-neutral-500">Chargement…</p>
        ) : rows.length === 0 ? (
          <p className="px-6 py-6 text-sm text-neutral-500">
            Aucun produit.{" "}
            <Link href="#nouveau" className="font-medium text-nova-800 underline">
              Créez le premier
            </Link>
            .
          </p>
        ) : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase text-neutral-500">
                <th className="px-6 py-3 font-medium">Produit</th>
                <th className="px-4 py-3 font-medium">Catégorie</th>
                <th className="px-4 py-3 font-medium">Prix</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const v = p.variants[0];
                const stock = p.variants.reduce((a, x) => a + x.stock, 0);
                return (
                  <tr key={p.id} className="border-b border-neutral-50 hover:bg-neutral-50/80">
                    <td className="px-6 py-3">
                      <p className="font-medium text-neutral-900">{p.name}</p>
                      <p className="font-mono text-xs text-neutral-500">{p.slug}</p>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{p.category}</td>
                    <td className="px-4 py-3 tabular-nums">
                      {v ? formatPrice(v.price, v.currency) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={stock <= 0 ? "destructive" : "secondary"}>{stock}</Badge>
                    </td>
                    <td className="px-6 py-3">
                      <select
                        className={selectClass}
                        value={p.status}
                        onChange={(e) =>
                          void onStatusChange(p.id, e.target.value as ProductStatusKey)
                        }
                        aria-label={`Statut ${p.name}`}
                      >
                        {(Object.keys(productStatusLabels) as ProductStatusKey[]).map((k) => (
                          <option key={k} value={k}>
                            {productStatusLabels[k]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  );
}
