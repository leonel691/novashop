"use client";

import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  Globe,
  Lock,
  Mail,
  Percent,
  Plug,
  Search,
  Settings2,
  Tag,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminSalesChart } from "@/components/admin/admin-sales-chart";
import { adminKpis, salesSeries } from "@/lib/admin-demo-data";
import { cn, formatPrice } from "@/lib/utils";

export type AdminModuleVariant = "offers" | "clients" | "newsletter" | "sales" | "settings";

type Props = {
  title: string;
  description: string;
  variant: AdminModuleVariant;
  docRefs?: string[];
};

function PreviewBanner({ docRefs }: { docRefs?: string[] }) {
  return (
    <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50 via-white to-nova-surface/60 p-4 ring-1 ring-amber-100 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <Plug className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900">Aperçu interface — module à brancher</p>
            <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-neutral-600">
              Données fictives pour valider l’expérience avant connexion API. Les actions seront activées
              au branchement backend.
            </p>
          </div>
        </div>
        <Badge variant="secondary" className="w-fit shrink-0 bg-white/80">
          Mode démo
        </Badge>
      </div>
      {docRefs?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2 border-t border-amber-100/80 pt-4">
          {docRefs.map((ref) => (
            <li
              key={ref}
              className="rounded-lg bg-white/70 px-2.5 py-1 text-[11px] font-medium text-neutral-600 ring-1 ring-neutral-200/80"
            >
              {ref}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function KpiCard({
  label,
  value,
  hint,
  trend,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint?: string;
  trend?: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="border-0 shadow-sm ring-1 ring-black/5">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">{label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-neutral-900">{value}</p>
            {hint ? <p className="mt-1 text-xs text-neutral-500">{hint}</p> : null}
          </div>
          <div className="flex size-9 items-center justify-center rounded-xl bg-nova-surface text-nova-800">
            <Icon className="size-4" />
          </div>
        </div>
        {trend ? (
          <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
            <TrendingUp className="size-3.5" />
            {trend}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

function PreviewToolbar({
  searchPlaceholder,
  actions,
}: {
  searchPlaceholder: string;
  actions: { label: string; variant?: "teal" | "secondary" }[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative max-w-sm flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
        <Input
          readOnly
          placeholder={searchPlaceholder}
          className="cursor-default bg-neutral-50 pl-10 opacity-80"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <Button
            key={action.label}
            type="button"
            variant={action.variant ?? "secondary"}
            size="sm"
            disabled
            className="opacity-70"
            title="Module à brancher"
          >
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ tone, children }: { tone: "green" | "amber" | "neutral" | "sky"; children: React.ReactNode }) {
  const tones = {
    green: "bg-emerald-50 text-emerald-800 ring-emerald-200/80",
    amber: "bg-amber-50 text-amber-900 ring-amber-200/80",
    neutral: "bg-neutral-100 text-neutral-700 ring-neutral-200/80",
    sky: "bg-sky-50 text-sky-800 ring-sky-200/80",
  };
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", tones[tone])}>
      {children}
    </span>
  );
}

function MockTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: (string | React.ReactNode)[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-black/5">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-100 bg-neutral-50/80 text-xs uppercase tracking-wide text-neutral-500">
            {columns.map((col) => (
              <th key={col} className="px-4 py-3 font-medium first:pl-6 last:pr-6">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-neutral-50 transition-colors hover:bg-neutral-50/60">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3.5 text-neutral-700 first:pl-6 last:pr-6">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NewsletterPreview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard label="Abonnés actifs" value="4 820" hint="Liste principale + segments" trend="+6,2 % ce mois" icon={Mail} />
        <KpiCard label="Taux d’ouverture" value="31,4 %" hint="Moyenne 30 jours" trend="+2,1 pt" icon={ArrowUpRight} />
        <KpiCard label="Campagnes actives" value="3" hint="1 programmée cette semaine" icon={Bell} />
      </div>
      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Campagnes marketing</CardTitle>
            <CardDescription>Envois, segments et mesure ROI — aperçu CRM (.docs K).</CardDescription>
          </div>
          <PreviewToolbar
            searchPlaceholder="Rechercher une campagne…"
            actions={[
              { label: "Nouvelle campagne", variant: "teal" },
              { label: "Exporter" },
            ]}
          />
        </CardHeader>
        <CardContent>
          <MockTable
            columns={["Campagne", "Statut", "Envoyés", "Ouvertures", "ROI"]}
            rows={[
              ["Soldes printemps 2026", <StatusPill key="s1" tone="green">Envoyée</StatusPill>, "12 400", "34,2 %", <span key="r1" className="font-semibold text-emerald-700">+18 %</span>],
              ["Nouveautés mai", <StatusPill key="s2" tone="sky">Programmée</StatusPill>, "—", "—", "—"],
              ["Panier abandonné J+2", <StatusPill key="s3" tone="amber">Automatique</StatusPill>, "892", "22,1 %", <span key="r3" className="font-semibold text-emerald-700">+8 %</span>],
              ["Newsletter hebdo", <StatusPill key="s4" tone="green">Envoyée</StatusPill>, "4 820", "28,7 %", <span key="r4" className="font-semibold text-emerald-700">+12 %</span>],
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function ClientsPreview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard label="Comptes clients" value="2 148" trend="+124 ce mois" icon={Users} />
        <KpiCard label="Fournisseurs en attente" value="7" hint="Validation admin requise" icon={Tag} />
        <KpiCard label="Segments actifs" value="5" hint="VIP, inactifs, gros paniers…" icon={Users} />
      </div>
      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Base clients & rôles</CardTitle>
            <CardDescription>Comptes, fournisseurs et segmentation (.docs A & D).</CardDescription>
          </div>
          <PreviewToolbar
            searchPlaceholder="Nom, email, rôle…"
            actions={[
              { label: "Inviter", variant: "teal" },
              { label: "Segments" },
            ]}
          />
        </CardHeader>
        <CardContent>
          <MockTable
            columns={["Client", "Email", "Rôle", "Segment", "Inscription"]}
            rows={[
              [<span key="n1" className="font-medium text-neutral-900">Marie Kouam</span>, "marie.k@email.com", <StatusPill key="r1" tone="neutral">Client</StatusPill>, "VIP", "12/01/2026"],
              [<span key="n2" className="font-medium text-neutral-900">Studio Afro Mode</span>, "contact@studioafro.cm", <StatusPill key="r2" tone="amber">Fournisseur</StatusPill>, "—", "08/03/2026"],
              [<span key="n3" className="font-medium text-neutral-900">Jean-Paul M.</span>, "jp.martin@email.com", <StatusPill key="r3" tone="neutral">Client</StatusPill>, "Inactif 90j", "22/11/2025"],
              [<span key="n4" className="font-medium text-neutral-900">Admin NovaShop</span>, "admin@novashop.local", <StatusPill key="r4" tone="sky">Admin</StatusPill>, "—", "01/01/2026"],
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function OffersPreview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard label="Promos actives" value="4" icon={Percent} />
        <KpiCard label="Utilisations (30j)" value="386" trend="+22 % vs période préc." icon={Tag} />
        <KpiCard label="CA généré" value={formatPrice(1_240_000, "XAF")} hint="Codes promo appliqués" icon={Wallet} />
      </div>
      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Codes promo & offres</CardTitle>
            <CardDescription>Périodes, éligibilité et conditions panier (.docs D).</CardDescription>
          </div>
          <PreviewToolbar
            searchPlaceholder="Code, libellé…"
            actions={[
              { label: "Créer une offre", variant: "teal" },
              { label: "Dupliquer" },
            ]}
          />
        </CardHeader>
        <CardContent>
          <MockTable
            columns={["Code", "Réduction", "Période", "Utilisations", "Statut"]}
            rows={[
              [<span key="c1" className="font-mono font-semibold text-nova-800">ETE26</span>, "-20 %", "01/06 — 30/06/2026", "142", <StatusPill key="s1" tone="green">Active</StatusPill>],
              [<span key="c2" className="font-mono font-semibold text-nova-800">BIENVENUE</span>, "-10 %", "Permanente", "89", <StatusPill key="s2" tone="green">Active</StatusPill>],
              [<span key="c3" className="font-mono font-semibold text-nova-800">FLASH24</span>, "-15 %", "Expirée", "55", <StatusPill key="s3" tone="neutral">Inactive</StatusPill>],
              [<span key="c4" className="font-mono font-semibold text-nova-800">LIVRAISON0</span>, "Livraison offerte", "01/05 — 31/05/2026", "100", <StatusPill key="s4" tone="amber">Brouillon</StatusPill>],
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function SalesPreview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="CA (30j)" value={formatPrice(adminKpis.revenue30d, "XAF")} trend={`+${adminKpis.revenueTrendPct} %`} icon={Wallet} />
        <KpiCard label="Commandes" value={adminKpis.orders30d.toLocaleString("fr-FR")} trend={`+${adminKpis.ordersTrendPct} %`} icon={Tag} />
        <KpiCard label="Panier moyen" value={formatPrice(Math.round(adminKpis.revenue30d / adminKpis.orders30d), "XAF")} icon={TrendingUp} />
        <KpiCard label="Visiteurs (7j)" value={adminKpis.visitors7d.toLocaleString("fr-FR")} icon={Users} />
      </div>
      <Card className="border-0 shadow-md shadow-neutral-900/5 ring-1 ring-black/5">
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Performance ventes</CardTitle>
              <CardDescription>Filtres par période, canal et appareil (FR-014).</CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              {["7 jours", "Canal", "Appareil", "Pays"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  disabled
                  className="inline-flex h-9 cursor-default items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-xs font-medium text-neutral-600 opacity-80"
                  title="Module à brancher"
                >
                  {filter}
                  <ChevronDown className="size-3.5" />
                </button>
              ))}
              <Button type="button" size="sm" variant="secondary" disabled className="opacity-70">
                Exporter CSV
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AdminSalesChart data={salesSeries} />
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsPreview() {
  const sections = [
    {
      title: "Devises & tarification",
      icon: Wallet,
      fields: [
        { label: "Devise principale", value: "XAF — Franc CFA" },
        { label: "Devises affichées", value: "XAF, EUR, USD" },
        { label: "Arrondi des prix", value: "100 XAF" },
      ],
    },
    {
      title: "SEO & vitrine",
      icon: Globe,
      fields: [
        { label: "Titre meta boutique", value: "NovaShop — E-commerce lifestyle" },
        { label: "Description", value: "Catalogue premium, checkout fluide…" },
      ],
    },
    {
      title: "Paiements & webhooks",
      icon: Settings2,
      fields: [
        { label: "Stripe webhook", value: "https://api.novashop.local/hooks/stripe" },
        { label: "Mobile Money callback", value: "Non configuré" },
      ],
    },
    {
      title: "Sécurité admin",
      icon: Lock,
      fields: [
        { label: "MFA obligatoire", value: "Désactivé (aperçu)" },
        { label: "Journal d’audit", value: "AuditLog — 128 entrées (démo)" },
      ],
    },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {sections.map((section) => (
        <Card key={section.title} className="border-0 shadow-sm ring-1 ring-black/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-xl bg-nova-surface text-nova-800">
                <section.icon className="size-4" />
              </div>
              <CardTitle className="text-base">{section.title}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {section.fields.map((field) => (
              <div key={field.label}>
                <label className="mb-1.5 block text-xs font-medium text-neutral-500">{field.label}</label>
                <Input readOnly value={field.value} className="cursor-default bg-neutral-50 opacity-80" />
              </div>
            ))}
            <Button type="button" size="sm" variant="secondary" disabled className="opacity-70">
              Enregistrer
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

const previews: Record<AdminModuleVariant, () => React.ReactNode> = {
  newsletter: NewsletterPreview,
  clients: ClientsPreview,
  offers: OffersPreview,
  sales: SalesPreview,
  settings: SettingsPreview,
};

export function AdminModulePlaceholder({ title, description, variant, docRefs }: Props) {
  const Preview = previews[variant];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">{title}</h1>
        <p className="mt-1 text-sm text-neutral-600">{description}</p>
      </div>

      <PreviewBanner docRefs={docRefs} />
      <Preview />
    </div>
  );
}
