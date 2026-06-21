"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  fetchAdminChannels,
  fetchAdminFunnel,
  fetchAdminRecentEvents,
  hasAdminApi,
} from "@/lib/admin-api";
import { funnelSteps, trackingEventsSample } from "@/lib/admin-demo-data";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { cn } from "@/lib/utils";

const defaultChannelMix = [
  { name: "Direct", value: 32, color: "#0f766e" },
  { name: "SEO", value: 28, color: "#14b8a6" },
  { name: "Social", value: 22, color: "#5eead4" },
  { name: "Email", value: 12, color: "#99f6e4" },
  { name: "Ads", value: 6, color: "#ccfbf1" },
];

const funnelLabels: Record<string, string> = {
  page_view: "Vues pages",
  product_view: "Vues produit",
  add_to_cart: "Ajouts panier",
  checkout_started: "Checkout démarré",
  order_completed: "Commandes payées",
};

export function AdminAnalyticsView() {
  const [liveFunnel, setLiveFunnel] = useState<
    { step: string; count: number }[] | null
  >(null);
  const [channelMix, setChannelMix] = useState(defaultChannelMix);
  const [events, setEvents] = useState(trackingEventsSample);
  const [liveChannels, setLiveChannels] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!hasAdminApi()) return;
      const [funnel, channels, recent] = await Promise.all([
        fetchAdminFunnel(),
        fetchAdminChannels(),
        fetchAdminRecentEvents(),
      ]);
      if (cancelled) return;
      if (funnel?.length) setLiveFunnel(funnel);
      if (channels?.length) {
        setChannelMix(channels);
        setLiveChannels(true);
      }
      if (recent?.length) {
        setEvents(
          recent.map((r) => ({
            id: r.id,
            name: r.name,
            session: r.session,
            channel: r.channel,
            device: r.device,
            at: new Date(r.at).toLocaleString("fr-FR"),
          })),
        );
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const funnelSource = liveFunnel?.length
    ? liveFunnel.map((s) => ({
        id: s.step,
        label: funnelLabels[s.step] ?? s.step,
        count: s.count,
      }))
    : funnelSteps;

  const maxFunnel = Math.max(...funnelSource.map((s) => s.count), 1);
  const funnelBars = funnelSource.map((s) => ({
    ...s,
    pct: Math.round((s.count / maxFunnel) * 100),
  }));

  const subtitle = useMemo(
    () =>
      liveFunnel?.length
        ? "Données agrégées depuis la table tracking (API)."
        : "Agrégation démo ou API indisponible.",
    [liveFunnel],
  );

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Analytics & tracking"
        description={`Funnel, événements et canaux. ${subtitle}`}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader>
            <CardTitle>Funnel de conversion</CardTitle>
            <CardDescription>
              {liveFunnel?.length
                ? "Comptage global par type d’événement (API)."
                : "Agrégation démo (page_view → order_completed)"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={funnelBars}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={120}
                    tick={{ fontSize: 11, fill: "#4b5563" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v: number) => [v.toLocaleString("fr-FR"), "Événements"]}
                    contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb" }}
                  />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader>
            <CardTitle>Répartition par canal</CardTitle>
            <CardDescription>
              {liveChannels
                ? "Répartition par source_channel (API)."
                : "Attribution marketing (démo)"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-[280px] flex-col items-center justify-center sm:flex-row sm:gap-6">
              <div className="h-[200px] w-full max-w-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={channelMix}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={2}
                    >
                      {channelMix.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => [`${v}%`, "Part"]} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-4 flex flex-wrap justify-center gap-3 sm:mt-0 sm:flex-col sm:justify-center">
                {channelMix.map((c) => (
                  <li key={c.name} className="flex items-center gap-2 text-sm">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: c.color }}
                    />
                    <span className="text-neutral-700">{c.name}</span>
                    <span className="font-medium text-neutral-900">{c.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Flux d’événements récents</CardTitle>
          <CardDescription>
            Exemple de lignes (démo) — la liste temps réel viendra d’un endpoint dédié.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 sm:px-6">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                <th className="px-6 py-3 font-medium">Événement</th>
                <th className="px-4 py-3 font-medium">Session</th>
                <th className="px-4 py-3 font-medium">Canal</th>
                <th className="px-4 py-3 font-medium">Appareil</th>
                <th className="px-6 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              {events.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/80"
                >
                  <td className="px-6 py-3 font-mono text-xs text-neutral-800">{row.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-neutral-500">{row.session}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs font-medium",
                        row.channel === "direct" && "bg-neutral-100 text-neutral-700",
                        row.channel === "seo" && "bg-emerald-50 text-emerald-800",
                        row.channel === "social" && "bg-sky-50 text-sky-800",
                        row.channel === "email" && "bg-violet-50 text-violet-800",
                      )}
                    >
                      {row.channel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">{row.device}</td>
                  <td className="px-6 py-3 text-right text-neutral-500">{row.at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
