"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSalesChart } from "@/components/admin/admin-sales-chart";
import {
  adminExportUrl,
  fetchAdminOverview,
  fetchAdminSalesSeries,
  hasAdminApi,
} from "@/lib/admin-api";
import { adminKpis, salesSeries } from "@/lib/admin-demo-data";
import { formatPrice } from "@/lib/utils";

export function AdminSalesView() {
  const [overview, setOverview] = useState<Awaited<ReturnType<typeof fetchAdminOverview>>>(null);
  const [series, setSeries] = useState(salesSeries);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!hasAdminApi()) return;
      const [ov, s] = await Promise.all([fetchAdminOverview(), fetchAdminSalesSeries()]);
      if (cancelled) return;
      if (ov) {
        setOverview(ov);
        setLive(true);
      }
      if (s?.length) setSeries(s);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const revenue = live && overview ? overview.revenue : adminKpis.revenue30d;
  const orders = live && overview ? overview.purchases : adminKpis.orders30d;
  const avgBasket = live && overview ? overview.avgBasket : Math.round(revenue / Math.max(orders, 1));
  const exportUrl = adminExportUrl("csv");

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Ventes & performance"
        description="Synthèse du chiffre d’affaires, paniers et tendances sur 7 jours."
      >
        {exportUrl ? (
          <Button asChild variant="secondary" size="sm" className="gap-2">
            <a href={exportUrl} download="novashop-analytics.csv">
              <Download className="size-4" />
              Export CSV
            </a>
          </Button>
        ) : null}
        <Button asChild variant="secondary" size="sm">
          <Link href="/admin/analytics">Analytics détaillés</Link>
        </Button>
      </AdminPageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Indice CA (30 j.)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatPrice(revenue, "XAF")}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Commandes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{orders.toLocaleString("fr-FR")}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Panier moyen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatPrice(avgBasket, "XAF")}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Conversion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {live && overview
                ? `${(overview.conversionRate * 100).toFixed(1)} %`
                : `${((adminKpis.buyers7d / adminKpis.visitors7d) * 100).toFixed(1)} %`}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle className="text-lg">Évolution sur 7 jours</CardTitle>
          <CardDescription>
            {live ? "Série depuis l’API (événements order_completed)." : "Données de démonstration."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminSalesChart data={series} />
        </CardContent>
      </Card>
    </div>
  );
}
