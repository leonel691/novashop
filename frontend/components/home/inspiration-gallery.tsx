"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  inspirationCategories,
  inspirationLooks,
  type InspirationCategory,
  type InspirationLook,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE = 12;
const LOAD_STEP = 8;

const sizeClasses: Record<InspirationLook["size"], string> = {
  hero: "col-span-2 row-span-2 min-h-[280px] sm:min-h-[320px] md:col-span-6 md:row-span-2 md:min-h-0",
  tall: "col-span-1 row-span-2 min-h-[240px] sm:min-h-[280px] md:col-span-3 md:row-span-2 md:min-h-0",
  wide: "col-span-2 row-span-1 min-h-[180px] md:col-span-6 md:row-span-1 md:min-h-0",
  square: "col-span-1 row-span-1 min-h-[180px] sm:min-h-[200px] md:col-span-3 md:row-span-1 md:min-h-0",
  sm: "col-span-1 row-span-1 min-h-[160px] md:col-span-2 md:row-span-1 md:min-h-0",
};

type InspirationGalleryProps = {
  className?: string;
};

function LookCard({
  look,
  index,
  compact,
}: {
  look: InspirationLook;
  index: number;
  compact?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: Math.min(index * 0.04, 0.35), duration: 0.4 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm ring-1 ring-black/5",
        !compact && sizeClasses[look.size],
        compact && "aspect-[3/4] min-w-[200px] shrink-0 snap-start sm:min-w-[220px]",
      )}
    >
      <Image
        src={look.image}
        alt={look.title}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
        sizes={
          compact
            ? "220px"
            : look.size === "hero" || look.size === "wide"
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 50vw, 25vw"
        }
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <div className="flex flex-wrap gap-1.5">
          {look.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className={cn("mt-2 font-semibold leading-snug", compact ? "text-sm" : "text-base sm:text-lg")}>
          {look.title}
        </p>
        <Link
          href={`/shop?q=${encodeURIComponent(look.shopQuery)}`}
          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-nova-gold transition hover:text-white"
        >
          Voir le look
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}

export function InspirationGallery({ className }: InspirationGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<InspirationCategory | "all">("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? inspirationLooks
        : inspirationLooks.filter((l) => l.category === activeCategory),
    [activeCategory],
  );

  const featured = useMemo(
    () => inspirationLooks.filter((l) => l.featured),
    [],
  );

  const visibleLooks = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function selectCategory(id: InspirationCategory | "all") {
    setActiveCategory(id);
    setVisibleCount(INITIAL_VISIBLE);
  }

  return (
    <section
      className={cn(
        "mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20",
        className,
      )}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-nova-surface px-3 py-1 text-xs font-semibold uppercase tracking-wide text-nova-800">
            <Sparkles className="size-3.5" />
            {inspirationLooks.length} looks · 5 univers
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
            Looks & idées style — sélection NovaShop
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-neutral-600 lg:text-right">
          Tenues, accessoires et ambiance boutique. Filtrez par univers, parcourez la galerie
          puis retrouvez les produits sur la page{" "}
          <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
            boutique
          </Link>
          .
        </p>
      </div>

      <div className="mt-8 -mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
        <div className="flex min-w-max gap-2">
          {inspirationCategories.map((cat) => {
            const count =
              cat.id === "all"
                ? inspirationLooks.length
                : inspirationLooks.filter((l) => l.category === cat.id).length;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                  active
                    ? "bg-nova-900 text-white shadow-md"
                    : "bg-white text-neutral-700 ring-1 ring-black/5 hover:bg-neutral-50",
                )}
              >
                {cat.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-bold",
                    active ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-neutral-900">Sélection éditoriale</h3>
            <p className="text-sm text-neutral-500">Défilez horizontalement pour découvrir les coups de cœur.</p>
          </div>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 [scrollbar-width:thin]">
          {featured.map((look, i) => (
            <LookCard key={look.id} look={look} index={i} compact />
          ))}
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-neutral-900">Galerie complète</h3>
            <p className="text-sm text-neutral-500">
              Grille dynamique — {filtered.length} visuel{filtered.length > 1 ? "s" : ""} dans cette sélection.
            </p>
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:auto-rows-[150px] lg:auto-rows-[165px]"
          >
            {visibleLooks.map((look, i) => (
              <LookCard key={look.id} look={look} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-sm text-neutral-500">
            Aucun look dans cette catégorie pour le moment.
          </p>
        ) : null}

        {hasMore ? (
          <div className="mt-8 flex justify-center">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setVisibleCount((n) => Math.min(n + LOAD_STEP, filtered.length))}
            >
              Afficher plus ({filtered.length - visibleCount} restants)
            </Button>
          </div>
        ) : null}
      </div>

      <div className="mt-12 flex flex-col items-start gap-4 rounded-3xl bg-nova-900 px-6 py-8 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-lg font-bold">Prêt à shopper ?</p>
          <p className="mt-1 max-w-lg text-sm text-white/75">
            Tous les looks renvoient vers le catalogue — filtres, tailles et paiements mobiles inclus.
          </p>
        </div>
        <Button asChild variant="secondary" className="border-white/20 bg-white text-nova-900 hover:bg-neutral-100">
          <Link href="/shop">Explorer la boutique</Link>
        </Button>
      </div>
    </section>
  );
}
