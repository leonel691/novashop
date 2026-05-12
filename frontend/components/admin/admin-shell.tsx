"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Tag,
  Users,
  Warehouse,
  X,
} from "lucide-react";
import { adminLogout } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Vue d’ensemble", icon: LayoutDashboard, exact: true },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/produits", label: "Produits", icon: Package },
  { href: "/admin/offres", label: "Offres & promos", icon: Percent },
  { href: "/admin/stock", label: "Stock & inventaire", icon: Warehouse },
  { href: "/admin/commandes", label: "Commandes", icon: ShoppingBag },
  { href: "/admin/ventes", label: "Ventes", icon: Tag },
  { href: "/admin/clients", label: "Clients", icon: Users },
  { href: "/admin/newsletter", label: "Newsletter", icon: Mail },
  { href: "/admin/parametres", label: "Paramètres", icon: Settings },
];

function NavLink({
  href,
  label,
  Icon,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  Icon: typeof LayoutDashboard;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        active
          ? "bg-nova-900 text-white shadow-sm"
          : "text-neutral-600 hover:bg-white hover:text-neutral-900",
      )}
    >
      <Icon
        className={cn(
          "size-[18px] shrink-0 stroke-[1.75]",
          active ? "text-white" : "text-neutral-400 group-hover:text-nova-800",
        )}
      />
      <span className="flex-1">{label}</span>
      {active ? (
        <ChevronRight className="size-4 opacity-80" aria-hidden />
      ) : null}
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobile = () => setMobileOpen(false);

  const sidebar = (
    <div className="flex h-full flex-col border-r border-neutral-200/80 bg-white">
      <div className="flex items-center gap-2 border-b border-neutral-100 px-4 py-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-nova-900 font-serif text-lg font-bold text-white shadow-sm">
          N
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold tracking-tight text-neutral-900">NovaShop</p>
          <p className="text-xs text-neutral-500">Administration</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          aria-label="Fermer le menu"
          onClick={closeMobile}
        >
          <X className="size-5" />
        </Button>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3">
        {nav.map(({ href, label, icon: Icon, exact }) => (
          <NavLink
            key={href}
            href={href}
            label={label}
            Icon={Icon}
            active={isActive(href, exact)}
            onNavigate={closeMobile}
          />
        ))}
      </nav>

      <div className="border-t border-neutral-100 p-3">
        <Link
          href="/"
          onClick={closeMobile}
          className="mb-2 block rounded-xl px-3 py-2 text-center text-xs font-medium text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-nova-900"
        >
          Voir la boutique publique
        </Link>
        <form action={adminLogout}>
          <Button
            type="submit"
            variant="secondary"
            className="h-10 w-full justify-center gap-2 rounded-xl border-neutral-200 text-neutral-700"
          >
            <LogOut className="size-4" />
            Déconnexion
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#eef2f6]">
      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-label="Fermer le menu"
          onClick={closeMobile}
        />
      ) : null}

      <div className="flex min-h-screen">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-200 lg:static lg:translate-x-0",
            mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          )}
        >
          {sidebar}
        </aside>

        <div className="flex min-h-screen flex-1 flex-col lg:pl-0">
          <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-neutral-200/80 bg-white/90 px-4 py-3 backdrop-blur-md lg:px-8">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="shrink-0 lg:hidden"
              aria-label="Ouvrir le menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
            <div className="relative hidden max-w-md flex-1 md:block">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="search"
                placeholder="Rechercher commandes, produits, clients…"
                className="h-10 w-full rounded-full border border-neutral-200 bg-neutral-50 pl-10 pr-4 text-sm outline-none ring-nova-800/20 placeholder:text-neutral-400 focus:border-nova-700 focus:ring-2"
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-right text-sm sm:block">
                <span className="block font-semibold text-neutral-900">Espace admin</span>
                <span className="text-xs text-neutral-500">Gestion catalogue & tracking</span>
              </span>
            </div>
          </header>

          <div className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
