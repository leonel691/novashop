"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Heart, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useShoppingStore } from "@/lib/stores/use-shopping";
import { formatPrice } from "@/lib/utils";

export function PanierView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const tab: "panier" | "favoris" =
    tabParam === "favoris" ? "favoris" : "panier";

  const cart = useShoppingStore((s) => s.cart);
  const favorites = useShoppingStore((s) => s.favorites);
  const removeFromCart = useShoppingStore((s) => s.removeFromCart);
  const setQuantity = useShoppingStore((s) => s.setQuantity);
  const addToCart = useShoppingStore((s) => s.addToCart);
  const toggleFavorite = useShoppingStore((s) => s.toggleFavorite);

  const subtotal = cart.reduce(
    (acc, l) => acc + l.product.price * l.quantity,
    0,
  );
  const currency = cart[0]?.product.currency ?? "XAF";

  return (
    <div className="min-h-[60vh] bg-neutral-50 pb-28 pt-8 sm:pt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Panier & favoris
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Articles ajoutés au panier et liste de souhaits (stockés sur cet appareil).
        </p>

        <Tabs
          value={tab}
          onValueChange={(v) => {
            if (v === "favoris") router.replace("/panier?tab=favoris");
            else router.replace("/panier");
          }}
          className="mt-8"
        >
          <TabsList className="grid w-full max-w-md grid-cols-2 rounded-2xl bg-white p-1 shadow-sm ring-1 ring-black/5">
            <TabsTrigger
              value="panier"
              className="rounded-xl data-[state=active]:bg-nova-900 data-[state=active]:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="size-4" />
                Panier
                {cart.length > 0 ? (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {cart.reduce((a, l) => a + l.quantity, 0)}
                  </span>
                ) : null}
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="favoris"
              className="rounded-xl data-[state=active]:bg-nova-900 data-[state=active]:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="size-4" />
                Favoris
                {favorites.length > 0 ? (
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {favorites.length}
                  </span>
                ) : null}
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="panier" className="mt-6 focus-visible:outline-none">
            {cart.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center">
                <p className="text-neutral-600">Votre panier est vide.</p>
                <Button asChild className="mt-4">
                  <Link href="/shop">Continuer les achats</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white shadow-sm">
                  {cart.map((line) => (
                    <li
                      key={line.product.id}
                      className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                        <Image
                          src={line.product.image}
                          alt={line.product.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/shop?p=${line.product.slug}`}
                          className="font-semibold text-neutral-900 hover:text-nova-800"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-1 text-sm text-neutral-500">
                          {formatPrice(line.product.price, line.product.currency)} / unité
                        </p>
                      </div>
                      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                        <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-50 p-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            aria-label="Diminuer"
                            onClick={() =>
                              setQuantity(line.product.id, line.quantity - 1)
                            }
                          >
                            <Minus className="size-4" />
                          </Button>
                          <span className="min-w-8 text-center text-sm font-semibold">
                            {line.quantity}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            aria-label="Augmenter"
                            onClick={() =>
                              setQuantity(line.product.id, line.quantity + 1)
                            }
                          >
                            <Plus className="size-4" />
                          </Button>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => removeFromCart(line.product.id)}
                        >
                          <Trash2 className="mr-1 size-4" />
                          Retirer
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-neutral-500">Sous-total (démo)</p>
                    <p className="text-2xl font-bold text-neutral-900">
                      {formatPrice(subtotal, currency)}
                    </p>
                  </div>
                  <Button size="lg" className="sm:min-w-[200px]" disabled>
                    Passer commande (bientôt)
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="favoris" className="mt-6 focus-visible:outline-none">
            {favorites.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-10 text-center">
                <p className="text-neutral-600">Aucun favori pour le moment.</p>
                <Button asChild variant="secondary" className="mt-4">
                  <Link href="/shop">Découvrir la boutique</Link>
                </Button>
              </div>
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2">
                {favorites.map((p) => (
                  <li
                    key={p.id}
                    className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/shop?p=${p.slug}`}
                        className="font-medium text-neutral-900 hover:text-nova-800"
                      >
                        {p.name}
                      </Link>
                      <p className="mt-1 text-sm font-semibold text-neutral-800">
                        {formatPrice(p.price, p.currency)}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => addToCart(p)}
                        >
                          Ajouter au panier
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => toggleFavorite(p)}
                        >
                          Retirer
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
