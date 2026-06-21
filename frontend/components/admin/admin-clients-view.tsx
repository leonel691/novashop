"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { fetchAdminClients, hasAdminApi, type AdminClientRow } from "@/lib/admin-api";

function formatDate(iso: string | null) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("fr-FR", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export function AdminClientsView() {
  const [rows, setRows] = useState<AdminClientRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!hasAdminApi()) {
        if (!cancelled) setLoading(false);
        return;
      }
      const data = await fetchAdminClients();
      if (cancelled) return;
      if (data) {
        setRows(data);
        setLive(true);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Clients"
        description="Comptes synchronisés depuis Supabase Auth (table app_users)."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Comptes enregistrés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{loading ? "…" : rows.length}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5 sm:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Source
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-600">
              {live
                ? "Données live via GET /admin/clients."
                : "Connectez l’API ou attendez les premières inscriptions sur la boutique."}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Liste des clients</CardTitle>
          <CardDescription>E-mail, nom et dernière connexion.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto px-0 sm:px-6">
          {loading ? (
            <p className="px-6 py-8 text-sm text-neutral-500">Chargement…</p>
          ) : rows.length === 0 ? (
            <p className="px-6 py-8 text-sm text-neutral-500">Aucun client en base pour l’instant.</p>
          ) : (
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-500">
                  <th className="px-6 py-3 font-medium">Nom</th>
                  <th className="px-4 py-3 font-medium">E-mail</th>
                  <th className="px-4 py-3 font-medium">Inscription</th>
                  <th className="px-6 py-3 font-medium">Dernière connexion</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/80"
                  >
                    <td className="px-6 py-3 font-medium text-neutral-900">
                      {row.fullName?.trim() || "—"}
                    </td>
                    <td className="px-4 py-3 text-neutral-700">{row.email}</td>
                    <td className="px-4 py-3 text-neutral-500">{formatDate(row.createdAt)}</td>
                    <td className="px-6 py-3 text-neutral-500">{formatDate(row.lastLoginAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
