import { Suspense } from "react";
import { ShopView } from "@/components/shop/shop-view";

export const metadata = {
  title: "Boutique | NovaShop",
  description:
    "Catalogue NovaShop : recherche, filtres et grille produits. Nouveautés, inspirations et contact sur des pages dédiées ou dans le pied de page.",
};

function ShopFallback() {
  return (
    <div className="min-h-[50vh] animate-pulse bg-neutral-100" aria-hidden />
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopView />
    </Suspense>
  );
}
