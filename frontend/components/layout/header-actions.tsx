"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Search, ShoppingBag, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useShoppingStore } from "@/lib/stores/use-shopping";

const headerIconBtn =
  "rounded-full text-neutral-700 transition-all duration-200 ease-out hover:bg-nova-surface hover:text-nova-800 hover:shadow-md active:scale-95 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-out hover:[&_svg]:scale-110 hover:[&_svg]:text-nova-900 focus-visible:ring-2 focus-visible:ring-nova-800/25 focus-visible:ring-offset-2";

export function HeaderActions() {
  const router = useRouter();
  const count = useShoppingStore((s) => s.cartItemCount());
  const favCount = useShoppingStore((s) => s.favorites.length);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      <Button
        variant="ghost"
        size="icon"
        className={headerIconBtn}
        aria-label="Rechercher"
        onClick={() => setOpen(true)}
      >
        <Search className="size-5 stroke-[1.75]" />
      </Button>
      {open ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Fermer la recherche"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-1/2 top-16 w-[min(92vw,520px)] -translate-x-1/2 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-black/10 sm:top-20">
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const next = q.trim();
                setOpen(false);
                if (next) router.push(`/shop?q=${encodeURIComponent(next)}`);
                else router.push("/shop");
              }}
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rechercher un produit…"
                  className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-sm outline-none focus:border-nova-800 focus:ring-2 focus:ring-nova-800/20"
                />
              </div>
              <Button type="submit" variant="teal" className="shrink-0">
                Rechercher
              </Button>
            </form>
          </div>
        </div>
      ) : null}
      <Button
        variant="ghost"
        size="icon"
        className={cn(headerIconBtn, "hidden sm:inline-flex relative")}
        aria-label="Favoris"
        asChild
      >
        <Link href="/panier?tab=favoris">
          <Heart className="size-5 stroke-[1.75]" />
          {favCount > 0 ? (
            <span className="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-nova-900 px-1 text-[10px] font-bold text-white ring-2 ring-white">
              {favCount > 9 ? "9+" : favCount}
            </span>
          ) : null}
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={cn(headerIconBtn, "relative")}
        aria-label="Panier"
        asChild
      >
        <Link href="/panier">
          <ShoppingBag className="size-5 stroke-[1.75]" />
          {count > 0 ? (
            <span
              className={cn(
                "absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-md ring-2 ring-white",
                count > 0 && "cart-badge-pulse",
              )}
            >
              {count > 99 ? "99+" : count}
            </span>
          ) : null}
        </Link>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={cn(headerIconBtn, "rounded-full")}
        aria-label="Profil"
        asChild
      >
        <Link href="/profil">
          <UserRound className="size-5 stroke-[1.75]" />
        </Link>
      </Button>
    </div>
  );
}
