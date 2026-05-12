import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { HeaderActions } from "@/components/layout/header-actions";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/shop", label: "Boutique" },
  { href: "/nouveautes", label: "Nouveautés" },
  { href: "/inspiration", label: "Inspirations" },
];

const headerIconBtn =
  "rounded-full text-neutral-700 transition-all duration-200 ease-out hover:bg-nova-surface hover:text-nova-800 hover:shadow-md active:scale-95 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-out hover:[&_svg]:scale-110 hover:[&_svg]:text-nova-900 focus-visible:ring-2 focus-visible:ring-nova-800/25 focus-visible:ring-offset-2";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className={cn(headerIconBtn, "lg:hidden")}
            aria-label="Menu"
          >
            <Menu className="size-5 stroke-[1.75]" />
          </Button>
          <Link
            href="/"
            className="group flex items-center gap-2 transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-nova-900 font-serif text-lg font-bold text-white transition-colors duration-200 group-hover:bg-nova-800">
              N
            </span>
            <span className="text-lg font-bold tracking-tight text-neutral-900 sm:text-xl">
              Nova<span className="text-nova-800 transition-colors duration-200 group-hover:text-nova-900">Shop</span>
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-all duration-200 hover:bg-nova-surface hover:text-nova-900 active:scale-[0.97]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <HeaderActions />
      </div>
    </header>
  );
}
