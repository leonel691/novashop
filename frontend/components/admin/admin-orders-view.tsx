"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  mockOrdersAdmin,
  type AdminOrderRow,
  type AdminOrderStatus,
} from "@/lib/admin-demo-data";
import { formatPrice, cn } from "@/lib/utils";

const selectClass = cn(
  "h-9 rounded-lg border border-neutral-200 bg-white px-2 text-xs sm:text-sm",
  "outline-none focus:border-nova-700 focus:ring-2 focus:ring-nova-800/15",
);

const statusLabels: Record<AdminOrderStatus, string> = {
  pending: "En attente",
  paid: "Payée",
  preparing: "Préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
};

export function AdminOrdersView() {
  const [rows, setRows] = useState<AdminOrderRow[]>(mockOrdersAdmin);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          Commandes
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Recherche et changement de statut — aligné sur le cycle .docs (pending → delivered).
        </p>
      </div>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>File des commandes</CardTitle>
          <CardDescription>Mise à jour locale (démo) jusqu’à connexion API / webhooks.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 sm:px-6">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                <th className="px-6 py-3 font-medium">N°</th>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Montant</th>
                <th className="px-4 py-3 font-medium">Statut</th>
                <th className="px-6 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/80"
                >
                  <td className="px-6 py-3 font-mono text-xs font-medium text-neutral-800">
                    {row.number}
                  </td>
                  <td className="px-4 py-3 text-neutral-800">{row.customer}</td>
                  <td className="px-4 py-3 font-medium tabular-nums">
                    {formatPrice(row.total, row.currency)}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      className={selectClass}
                      value={row.status}
                      onChange={(e) => {
                        const status = e.target.value as AdminOrderStatus;
                        setRows((prev) =>
                          prev.map((r) => (r.id === row.id ? { ...r, status } : r)),
                        );
                      }}
                      aria-label={`Statut pour ${row.number}`}
                    >
                      {(Object.keys(statusLabels) as AdminOrderStatus[]).map((s) => (
                        <option key={s} value={s}>
                          {statusLabels[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-3 text-neutral-500">{row.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
