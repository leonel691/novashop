"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
const STORAGE_KEY = "novashop-admin-promos-v1";

type Promo = {
  id: string;
  code: string;
  label: string;
  discountPct: number;
  active: boolean;
};

const defaultPromos: Promo[] = [
  { id: "1", code: "BIENVENUE10", label: "Bienvenue -10 %", discountPct: 10, active: true },
  { id: "2", code: "NOVA15", label: "Fidélité -15 %", discountPct: 15, active: false },
];

function readStoredPromos(): Promo[] {
  if (typeof window === "undefined") return defaultPromos;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Promo[]) : defaultPromos;
  } catch {
    return defaultPromos;
  }
}

export function AdminOffersView() {
  const [promos, setPromos] = useState<Promo[]>(readStoredPromos);
  const [code, setCode] = useState("");
  const [label, setLabel] = useState("");
  const [pct, setPct] = useState("10");

  function persist(next: Promo[]) {
    setPromos(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function addPromo(e: React.FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!c) return;
    persist([
      ...promos,
      {
        id: crypto.randomUUID(),
        code: c,
        label: label.trim() || c,
        discountPct: Math.min(100, Math.max(1, Number.parseInt(pct, 10) || 10)),
        active: true,
      },
    ]);
    setCode("");
    setLabel("");
    setPct("10");
  }

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Offres & promos"
        description="Codes promotionnels (stockage local admin — branchement checkout à venir)."
      />

      <Card className="max-w-xl border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Nouveau code</CardTitle>
          <CardDescription>Créez un coupon pour campagnes marketing.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-3 sm:grid-cols-2" onSubmit={addPromo}>
            <Input
              placeholder="CODE"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="font-mono uppercase sm:col-span-1"
              required
            />
            <Input
              placeholder="Libellé"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
            />
            <Input
              type="number"
              min={1}
              max={100}
              placeholder="%"
              value={pct}
              onChange={(e) => setPct(e.target.value)}
            />
            <Button type="submit" variant="teal" className="sm:col-span-2">
              Ajouter
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader>
          <CardTitle>Codes actifs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {promos.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-100 bg-neutral-50/80 px-4 py-3"
            >
              <div>
                <p className="font-mono text-sm font-semibold text-nova-900">{p.code}</p>
                <p className="text-xs text-neutral-500">
                  {p.label} · −{p.discountPct} %
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant={p.active ? "teal" : "secondary"}
                onClick={() =>
                  persist(promos.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)))
                }
              >
                {p.active ? "Actif" : "Inactif"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
