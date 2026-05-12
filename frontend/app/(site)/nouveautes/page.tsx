import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Nouveautés",
  description:
    "Derniers articles NovaShop : vêtements, chaussures, bijoux, accessoires et tech.",
};

export default function NouveautesPage() {
  const list = products.filter((p) => p.isNew);

  return (
    <div className="bg-neutral-50">
      <section className="relative h-[min(32vh,360px)] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-nova-gold">
            NovaShop
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Nouveautés
          </h1>
          <p className="mt-3 max-w-md text-sm text-white/85">
            Articles récemment ajoutés — collections saisonnières et sélections fraîches.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-sm text-neutral-600">
            <span className="font-semibold text-neutral-900">{list.length}</span>{" "}
            article(s) pour l’instant (données de démonstration).
          </p>
          <Button asChild>
            <Link href="/shop">Catalogue complet</Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
