"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { useShoppingStore } from "@/lib/stores/use-shopping";

const baseItems = [
  { href: "/", label: "Accueil", icon: Home, badge: false as const },
  { href: "/shop", label: "Recherche", icon: Search, badge: false as const },
  { href: "/panier", label: "Panier", icon: ShoppingBag, badge: true as const },
  { href: "/profil", label: "Profil", icon: UserRound, badge: false as const },
];

function isDockItemActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname === "/shop";
  if (href === "/panier") return pathname === "/panier";
  if (href === "/profil") return pathname === "/profil";
  return pathname === href;
}

export function MobileDock() {
  const pathname = usePathname();
  const cartCount = useShoppingStore((s) => s.cartItemCount());

  return (
    <nav
      className="fixed bottom-4 left-1/2 z-50 w-[min(94vw,460px)] -translate-x-1/2 rounded-[1.75rem] bg-neutral-100/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur md:hidden"
      aria-label="Navigation mobile"
    >
      <div className="flex items-center justify-between gap-1 rounded-2xl bg-white px-1 py-1.5 ring-1 ring-neutral-200/80">
        {baseItems.map(({ href, label, icon: Icon, badge }) => {
          const active = isDockItemActive(href, pathname);
          const showCartBadge = badge && href === "/panier" && cartCount > 0;
          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "relative flex h-11 items-center justify-center rounded-full px-3 transition-all duration-200",
                active
                  ? "min-w-[122px] gap-2 bg-neutral-900 text-white"
                  : "min-w-[54px] text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
              )}
              aria-label={label}
            >
              <span className="relative flex size-5 items-center justify-center">
                <Icon className="size-5 stroke-[1.9]" />
                {showCartBadge ? (
                  <span
                    className={cn(
                      "absolute -right-1.5 -top-1.5 flex min-w-[16px] items-center justify-center rounded-full bg-red-500 px-0.5 text-[9px] font-bold leading-none text-white ring-2",
                      active ? "ring-neutral-900" : "ring-white",
                    )}
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                ) : null}
              </span>
              {active ? <span className="text-xs font-semibold">{label}</span> : null}
            </Link>
          );
        })}
      </div>
      <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-neutral-400/80" />
    </nav>
  );
}
