"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/product/product-card";
import { catalogTabs, products } from "@/lib/mock-data";

const categoryByTab: Record<string, string> = {
  vetements: "Vêtements",
  chaussures: "Chaussures",
  bijoux: "Bijoux",
  accessoires: "Accessoires",
  tech: "Tech",
};

function productsForTab(tabId: string) {
  const cat = categoryByTab[tabId];
  return products.filter((p) => p.category === cat).slice(0, 4);
}

export function CatalogPreviewSection() {
  return (
    <section className="bg-neutral-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Coups de cœur par univers
            </h2>
            <p className="mt-2 max-w-xl text-neutral-600">
              Aperçu du catalogue multi-produits : chaque onglet renvoie vers les mêmes
              catégories que la page{" "}
              <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
                boutique
              </Link>
              .
            </p>
          </div>
        </div>

        <Tabs defaultValue={catalogTabs[0].id} className="mt-8">
          <div className="-mx-1 w-full overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
            <TabsList className="inline-flex h-auto min-w-max flex-nowrap gap-1 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
              {catalogTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="shrink-0 rounded-xl px-4 py-2.5 text-sm whitespace-nowrap text-neutral-600 data-[state=active]:bg-nova-900 data-[state=active]:text-white data-[state=active]:shadow-md"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {catalogTabs.map((tab) => {
            const items = productsForTab(tab.id);
            return (
              <TabsContent key={tab.id} value={tab.id} className="mt-6 focus-visible:outline-none">
                {items.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-10 text-center text-sm text-neutral-600">
                    Aucun produit dans cette catégorie pour l’instant.{" "}
                    <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
                      Voir la boutique
                    </Link>
                    .
                  </p>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((p) => (
                      <ProductCard key={`${tab.id}-${p.id}`} product={p} />
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
