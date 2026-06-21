"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Session } from "@supabase/supabase-js";
import { Home, Search, ShoppingBag } from "lucide-react";
import { CountBadge } from "@/components/ui/count-badge";
import { ProfileAuthControl } from "@/components/layout/profile-auth-control";
import { useMounted } from "@/lib/hooks/use-mounted";
import { useSupabaseSession } from "@/lib/hooks/use-supabase-session";
import { cn } from "@/lib/utils";
import { useShoppingStore } from "@/lib/stores/use-shopping";

const navItems = [
  { href: "/", label: "Accueil", icon: Home, badge: false as const },
  { href: "/shop", label: "Recherche", icon: Search, badge: false as const },
  { href: "/panier", label: "Panier", icon: ShoppingBag, badge: true as const },
] as const;

function isNavActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname === "/shop";
  if (href === "/panier") return pathname === "/panier";
  return pathname === href;
}

function isProfileDockActive(pathname: string, session: Session | null, mounted: boolean) {
  if (mounted && session) return pathname === "/profil";
  return pathname === "/auth" || pathname.startsWith("/auth/");
}

export function MobileDock() {
  const pathname = usePathname();
  const mounted = useMounted();
  const cartCount = useShoppingStore((s) => s.cartItemCount());
  const session = useSupabaseSession();
  const profileActive = isProfileDockActive(pathname, session, mounted);

  return (
    <nav
      className="fixed bottom-4 left-1/2 z-50 w-[min(94vw,460px)] -translate-x-1/2 rounded-[1.75rem] bg-neutral-100/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur md:hidden"
      aria-label="Navigation mobile"
    >
      <div className="flex items-center justify-between gap-1 rounded-2xl bg-white px-1 py-1.5 ring-1 ring-neutral-200/80">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const active = isNavActive(href, pathname);
          const showCartBadge = badge && href === "/panier";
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
                  <CountBadge
                    count={cartCount}
                    max={9}
                    className="-right-1.5 -top-1.5 min-w-[16px] px-0.5 text-[9px] leading-none"
                    ringClassName={active ? "ring-neutral-900" : "ring-white"}
                  />
                ) : null}
              </span>
              {active ? <span className="text-xs font-semibold">{label}</span> : null}
            </Link>
          );
        })}
        <ProfileAuthControl variant="dock" dockActive={profileActive} />
      </div>
      <div className="mx-auto mt-2.5 h-1 w-28 rounded-full bg-neutral-400/80" />
    </nav>
  );
}
