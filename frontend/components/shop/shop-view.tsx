"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ShopExploreRow } from "@/components/shop/shop-explore-row";
import { ShopSidebar } from "@/components/shop/shop-sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, products } from "@/lib/mock-data";
import { fetchProducts } from "@/lib/api-client";
import { cn } from "@/lib/utils";

function filterProducts(activeId: string) {
  if (activeId === "vetements") {
    return products.filter((p) => p.category === "Vêtements");
  }
  if (activeId === "chaussures") {
    return products.filter((p) => p.category === "Chaussures");
  }
  if (activeId === "bijoux") {
    return products.filter((p) => p.category === "Bijoux");
  }
  if (activeId === "accessoires") {
    return products.filter((p) => p.category === "Accessoires");
  }
  if (activeId === "tech") {
    return products.filter((p) => p.category === "Tech");
  }
  if (activeId === "discount") {
    return products.filter((p) => p.discountPct);
  }
  if (activeId === "best") {
    return [...products].sort((a, b) => b.rating - a.rating);
  }
  if (activeId === "new") {
    return products.filter((p) => p.isNew);
  }
  return products;
}

export function ShopView() {
  const searchParams = useSearchParams();
  const [activeId, setActiveId] = useState("all");
  const [query, setQuery] = useState("");
  const [remote, setRemote] = useState<typeof products | null>(null);

  const filtered = useMemo(() => filterProducts(activeId), [activeId]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return filtered;
    return filtered.filter((p) => p.name.toLowerCase().includes(q));
  }, [filtered, query]);

  const listToShow = useMemo(() => {
    if (!remote) return visible;
    // Map API format to existing ProductCard expectations (Product type)
    return remote;
  }, [remote, visible]);

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (!cat) return;
    const match = categories.find((c) => c.id === cat);
    if (match) startTransition(() => setActiveId(match.id));
  }, [searchParams]);

  useEffect(() => {
    const q = searchParams.get("q") ?? "";
    startTransition(() => setQuery(q));
  }, [searchParams]);

  useEffect(() => {
    let alive = true;
    const run = async () => {
      const cat = activeId === "all" ? undefined : activeId;
      const data = await fetchProducts({
        q: query.trim() || undefined,
        category: cat,
        limit: 60,
      });
      if (!alive) return;
      if (!data) {
        setRemote(null);
        return;
      }
      // Convert to the existing mock Product shape used by ProductCard
      setRemote(
        data.items.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          currency: p.currency,
          image:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
          category: p.category.name,
          rating: 4.7,
          reviews: 120,
        })),
      );
    };
    run();
    return () => {
      alive = false;
    };
  }, [activeId, query]);

  return (
    <div className="bg-neutral-50">
      <section className="relative h-[min(34vh,380px)] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
          alt="Boutique NovaShop"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-nova-gold">
            Catalogue
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Boutique
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/85 sm:text-base">
            Filtrez et parcourez tout le catalogue. Les{" "}
            <Link href="/nouveautes" className="font-semibold underline underline-offset-2 hover:text-white">
              nouveautés
            </Link>
            , les{" "}
            <Link href="/inspiration" className="font-semibold underline underline-offset-2 hover:text-white">
              inspirations
            </Link>{" "}
            et le{" "}
            <Link href="#contact" className="font-semibold underline underline-offset-2 hover:text-white">
              contact
            </Link>{" "}
            sont sur des pages dédiées ou dans le pied de page.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pb-28 pt-8 sm:px-6 lg:space-y-16 lg:px-8 lg:pb-12 lg:pt-10">
        <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:p-2 sm:pl-4">
          <p className="hidden text-sm font-medium text-neutral-500 sm:block sm:shrink-0">
            Recherche catalogue
          </p>
          <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              placeholder="Rechercher un produit…"
              className="border-0 bg-neutral-50 shadow-none sm:flex-1"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button
              type="button"
              className="shrink-0 px-6 sm:w-auto"
              onClick={() => {
                const next = new URLSearchParams(searchParams.toString());
                const q = query.trim();
                if (q) next.set("q", q);
                else next.delete("q");
                const suffix = next.toString();
                window.history.replaceState(null, "", suffix ? `/shop?${suffix}` : "/shop");
              }}
            >
              Rechercher
            </Button>
          </div>
        </div>

        <div id="catalog" className="scroll-mt-24">
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin] lg:hidden">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                  activeId === c.id
                    ? "border-nova-900 bg-nova-900 text-white"
                    : "border-neutral-200 bg-white text-neutral-700",
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start">
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <ShopSidebar activeId={activeId} onSelect={setActiveId} />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl">
                    Tous les produits
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600">
                    <span className="font-semibold text-neutral-900">
                      {listToShow.length}
                    </span>{" "}
                    résultat(s) — filtres identiques à la sidebar.
                  </p>
                </div>
                <Button asChild variant="secondary" size="sm" className="shrink-0">
                  <Link href="/nouveautes">Voir les nouveautés</Link>
                </Button>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {listToShow.map((p) => (
                  <ProductCard key={p.id} product={p} variant="catalog" />
                ))}
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-2 text-sm">
                {["<", "1", "2", "3", "…", "9", "10", ">"].map((x, i) => (
                  <button
                    key={`${x}-${i}`}
                    type="button"
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full border transition",
                      x === "1"
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-transparent text-neutral-600 hover:bg-neutral-100",
                    )}
                  >
                    {x}
                  </button>
                ))}
              </div>

              <ShopExploreRow />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
