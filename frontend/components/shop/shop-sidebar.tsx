"use client";

import {
  Footprints,
  Gem,
  Headphones,
  LayoutGrid,
  Package,
  Percent,
  Shirt,
  Sparkles,
  Star,
  Watch,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/mock-data";

const iconMap = {
  "layout-grid": LayoutGrid,
  shirt: Shirt,
  footprints: Footprints,
  gem: Gem,
  watch: Watch,
  headphones: Headphones,
} as const;

const secondary = [
  { id: "new", label: "Nouveautés", icon: Sparkles },
  { id: "best", label: "Best-sellers", icon: Star },
  { id: "discount", label: "Promotions", icon: Percent },
];

type ShopSidebarProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

export function ShopSidebar({ activeId, onSelect }: ShopSidebarProps) {
  return (
    <aside className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Catégorie
        </p>
        <nav className="mt-3 flex flex-col gap-1">
          {categories.map((c) => {
            const Icon = iconMap[c.icon];
            const active = activeId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect(c.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition",
                  active
                    ? "bg-neutral-100 text-neutral-900 ring-1 ring-neutral-200"
                    : "text-neutral-600 hover:bg-neutral-50",
                )}
              >
                <Icon className="size-5 shrink-0 opacity-80" />
                <span className="flex-1">{c.label}</span>
                {c.id === "all" ? (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    Hot
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Collections
        </p>
        <nav className="mt-3 flex flex-col gap-1">
          {secondary.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-neutral-600 transition hover:bg-neutral-50",
                activeId === id && "bg-neutral-100 font-medium text-neutral-900",
              )}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
        <div className="flex items-center gap-2 font-semibold text-neutral-900">
          <Package className="size-4" />
          Livraison locale
        </div>
        <p className="mt-2 leading-relaxed">
          Estimation à la caisse — partenaires urbains et suivi de colis intégré au MVP.
        </p>
      </div>
    </aside>
  );
}
