"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminPageHeader } from "@/components/admin/admin-page-header";

const STORAGE_KEY = "novashop-admin-newsletter-v1";

type Subscriber = { id: string; email: string; subscribedAt: string };

function readStoredSubs(): Subscriber[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Subscriber[]) : [];
  } catch {
    return [];
  }
}

export function AdminNewsletterView() {
  const [subs, setSubs] = useState<Subscriber[]>(readStoredSubs);
  const [email, setEmail] = useState("");

  function persist(next: Subscriber[]) {
    setSubs(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function add(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim().toLowerCase();
    if (!em || !em.includes("@")) return;
    if (subs.some((s) => s.email === em)) return;
    persist([
      { id: crypto.randomUUID(), email: em, subscribedAt: new Date().toISOString() },
      ...subs,
    ]);
    setEmail("");
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Newsletter"
        description="Liste d’abonnés (admin local) — envoi campagnes via outil externe à brancher."
      />

      <Card className="max-w-xl border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Ajouter un abonné</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="flex gap-2" onSubmit={add}>
            <Input
              type="email"
              placeholder="email@exemple.cm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button type="submit" variant="teal">
              Inscrire
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Abonnés ({subs.length})</CardTitle>
          <CardDescription>Export manuel ou intégration Mailchimp / Brevo ultérieure.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {subs.length === 0 ? (
            <p className="text-sm text-neutral-500">Aucun abonné enregistré.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-xs uppercase text-neutral-500">
                  <th className="py-2 font-medium">E-mail</th>
                  <th className="py-2 font-medium">Date</th>
                  <th className="py-2 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {subs.map((s) => (
                  <tr key={s.id} className="border-b border-neutral-50">
                    <td className="py-2">{s.email}</td>
                    <td className="py-2 text-neutral-500">
                      {new Date(s.subscribedAt).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="py-2 text-right">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="text-red-600"
                        onClick={() => persist(subs.filter((x) => x.id !== s.id))}
                      >
                        Retirer
                      </Button>
                    </td>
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
