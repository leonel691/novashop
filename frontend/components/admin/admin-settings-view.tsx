"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { hasAdminApi } from "@/lib/admin-api";

const rows = [
  {
    label: "API boutique",
    key: "NEXT_PUBLIC_API_BASE",
    value: process.env.NEXT_PUBLIC_API_BASE ?? "—",
  },
  {
    label: "Supabase (front)",
    key: "NEXT_PUBLIC_SUPABASE_URL",
    value: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Configuré" : "—",
  },
  {
    label: "Devise par défaut",
    key: "—",
    value: "XAF (Franc CFA)",
  },
  {
    label: "Seuil stock bas",
    key: "—",
    value: "28 unités",
  },
];

export function AdminSettingsView() {
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Paramètres"
        description="Configuration visible côté admin. Les secrets restent sur le serveur (backend .env)."
      />

      <Card className="max-w-2xl border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Environnement</CardTitle>
          <CardDescription>
            État des variables publiques Next.js et connexion API Nest.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex flex-col gap-1 rounded-xl border border-neutral-100 bg-neutral-50/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-neutral-900">{r.label}</p>
                <p className="font-mono text-xs text-neutral-500">{r.key}</p>
              </div>
              <p className="text-sm text-neutral-700">{r.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="max-w-2xl border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Back-office</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-neutral-600 space-y-2">
          <p>
            Authentification admin : cookie de session (voir{" "}
            <span className="font-mono text-xs">/admin/login</span>).
          </p>
          <p>
            API Nest : {hasAdminApi() ? "joignable via NEXT_PUBLIC_API_BASE." : "non configurée."}
          </p>
          <p className="text-xs text-neutral-500">
            JWT Supabase, base PostgreSQL et webhooks paiement se configurent dans backend/.env.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
