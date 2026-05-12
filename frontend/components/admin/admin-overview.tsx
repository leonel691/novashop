"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminSalesChart } from "@/components/admin/admin-sales-chart";
import {
  fetchAdminOverview,
  fetchAdminTopProducts,
  hasAdminApi,
  type AdminTopProduct,
} from "@/lib/admin-api";
import { adminKpis, salesSeries } from "@/lib/admin-demo-data";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

const placeholderImg =
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&q=80";

export function AdminOverview() {
  const [live, setLive] = useState(false);
  const [overview, setOverview] = useState<Awaited<
    ReturnType<typeof fetchAdminOverview>
  > | null>(null);
  const [topRemote, setTopRemote] = useState<AdminTopProduct[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!hasAdminApi()) return;
      const [ov, tp] = await Promise.all([
        fetchAdminOverview(),
        fetchAdminTopProducts(),
      ]);
      if (cancelled) return;
      if (ov && tp) {
        setOverview(ov);
        setTopRemote(tp);
        setLive(true);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const topDemo = [...products]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 5);

  const topList =
    live && topRemote?.length
      ? topRemote.slice(0, 5).map((p) => ({
          key: p.id,
          href: `/shop?q=${encodeURIComponent(p.slug)}`,
          name: p.name,
          sub: `${p.stock} en stock · ${p.category}`,
          price: p.price,
          currency: p.currency,
          image: placeholderImg,
        }))
      : topDemo.map((p) => ({
          key: p.id,
          href: `/shop?q=${encodeURIComponent(p.slug)}`,
          name: p.name,
          sub: `${p.reviews} avis`,
          price: p.price,
          currency: p.currency,
          image: p.image,
        }));

  const revenue = live && overview ? overview.revenue : adminKpis.revenue30d;
  const orders = live && overview ? overview.purchases : adminKpis.orders30d;
  const visitors = live && overview ? overview.visitors : adminKpis.visitors7d;
  const conversionPct = live && overview
    ? (overview.conversionRate * 100).toFixed(1)
    : (
        (adminKpis.buyers7d / Math.max(adminKpis.visitors7d, 1)) *
        100
      ).toFixed(1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Vue d’ensemble
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          {live ? (
            <>
              Données live depuis l’API (
              <span className="font-mono text-xs">NEXT_PUBLIC_API_BASE</span>
              ). Graphique temporel : démo.
            </>
          ) : (
            <>
              Suivi des ventes — données de démonstration (
              <span className="font-mono text-xs">NEXT_PUBLIC_API_BASE</span> absent ou API
              indisponible).
            </>
          )}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Indice CA (agrégat prix)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-neutral-900">
              {formatPrice(revenue, "XAF")}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp className="size-3.5" />
              {live ? "Données API (MVP)" : `+${adminKpis.revenueTrendPct}% vs période précédente`}
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Achats (événements)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-neutral-900">
              {orders.toLocaleString("fr-FR")}
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp className="size-3.5" />
              {live ? "Tracking order_completed" : `+${adminKpis.ordersTrendPct}%`}
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Visiteurs (sessions page_view)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-neutral-900">
              {visitors.toLocaleString("fr-FR")}
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              {live ? "Fenêtre 30 j. (API)" : "Sessions uniques (démo)"}
            </p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Taux de conversion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-neutral-900">{conversionPct}%</p>
            <p className="mt-1 text-xs text-neutral-500">
              {live ? "API (visiteurs → achats)" : "Visite → achat (FR-013, démo)"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5 lg:col-span-2">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0 pb-2">
            <div>
              <CardTitle className="text-lg">Analytique des ventes</CardTitle>
              <p className="text-sm text-neutral-500">
                {live
                  ? "Série hebdomadaire encore en démo (pas d’endpoint série temps réel)."
                  : "CA sur la dernière semaine (démo)"}
              </p>
            </div>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
              Semaine en cours
            </span>
          </CardHeader>
          <CardContent>
            <AdminSalesChart data={salesSeries} />
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader>
            <CardTitle className="text-lg">Meilleures ventes</CardTitle>
            <p className="text-sm text-neutral-500">
              {live ? "Depuis l’API (stock / prix)" : "Par engagement (avis, démo)"}
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {topList.map((row) => (
              <Link
                key={row.key}
                href={row.href}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-neutral-50"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                  <Image
                    src={row.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900">{row.name}</p>
                  <p className="text-xs text-neutral-500">{row.sub}</p>
                </div>
                <span className="text-sm font-semibold text-nova-900">
                  {formatPrice(row.price, row.currency)}
                </span>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
