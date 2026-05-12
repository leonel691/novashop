import { Suspense } from "react";
import type { Metadata } from "next";
import { PanierView } from "@/components/panier/panier-view";

export const metadata: Metadata = {
  title: "Panier & favoris",
  description: "Votre panier et vos articles favoris NovaShop.",
};

function PanierFallback() {
  return (
    <div className="min-h-[40vh] animate-pulse rounded-2xl bg-neutral-100" aria-hidden />
  );
}

export default function PanierPage() {
  return (
    <Suspense fallback={<PanierFallback />}>
      <PanierView />
    </Suspense>
  );
}
