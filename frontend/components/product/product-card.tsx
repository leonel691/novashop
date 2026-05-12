"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import { cn, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/mock-data";
import { useShoppingStore } from "@/lib/stores/use-shopping";

type Variant = "showcase" | "catalog";

type ProductCardProps = {
  product: Product;
  variant?: Variant;
  className?: string;
};

export function ProductCard({
  product,
  variant = "showcase",
  className,
}: ProductCardProps) {
  const formatted = formatPrice(product.price, product.currency);
  const toggleFavorite = useShoppingStore((s) => s.toggleFavorite);
  const addToCart = useShoppingStore((s) => s.addToCart);
  const isFavorite = useShoppingStore((s) => s.isFavorite(product.id));

  const onFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  const onAddCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  if (variant === "catalog") {
    return (
      <motion.article
        layout
        whileHover={{ y: -4 }}
        className={cn(
          "group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-sm transition-shadow hover:shadow-md",
          className,
        )}
      >
        <div className="relative aspect-square bg-neutral-100">
          <Link href={`/shop?p=${product.slug}`} className="absolute inset-0 block">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </Link>
          <Badge
            variant="secondary"
            className="pointer-events-none absolute left-3 top-3 bg-white/90 text-xs font-medium text-neutral-800"
          >
            {product.category}
          </Badge>
          <button
            type="button"
            onClick={onFav}
            aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
            className={cn(
              "absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow backdrop-blur transition hover:scale-105",
              isFavorite && "text-red-500",
            )}
          >
            <Heart className={cn("size-4", isFavorite && "fill-current")} />
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <div>
            <Link
              href={`/shop?p=${product.slug}`}
              className="font-semibold text-neutral-900 hover:text-nova-800"
            >
              {product.name}
            </Link>
            <div className="mt-1 flex items-center gap-1 text-sm text-neutral-600">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-neutral-900">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-neutral-400">
                ({product.reviews >= 1000 ? `${(product.reviews / 1000).toFixed(1)}k` : product.reviews} avis)
              </span>
            </div>
          </div>
          <p className="text-lg font-bold text-neutral-900">{formatted}</p>
          <div className="mt-auto flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="flex-1 rounded-xl text-xs"
              onClick={onAddCart}
            >
              Panier
            </Button>
            <Button size="sm" className="flex-1 rounded-xl text-xs" asChild>
              <Link href="/panier">Voir panier</Link>
            </Button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout
      whileHover={{ y: -3 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-nova-surface p-3 shadow-sm ring-1 ring-black/5",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-neutral-100">
        <Link href={`/shop?p=${product.slug}`} className="absolute inset-0 block">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 45vw, 280px"
          />
        </Link>
        {product.discountPct ? (
          <Badge variant="sky" className="pointer-events-none absolute left-3 top-3">
            -{product.discountPct}%
          </Badge>
        ) : null}
        <button
          type="button"
          onClick={onFav}
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          className={cn(
            "absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow backdrop-blur transition hover:scale-105",
            isFavorite && "text-red-500",
          )}
        >
          <Heart className={cn("size-4", isFavorite && "fill-current")} />
        </button>
        <Button
          type="button"
          size="icon"
          variant="teal"
          className="absolute bottom-3 right-3 z-10 size-11 shadow-lg"
          aria-label="Ajouter au panier"
          onClick={onAddCart}
        >
          <Plus className="size-5" />
        </Button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2 px-1 pb-1">
        <div>
          <Link
            href={`/shop?p=${product.slug}`}
            className="line-clamp-2 font-semibold text-neutral-900 hover:text-nova-800"
          >
            {product.name}
          </Link>
          {product.deliveryDays ? (
            <p className="mt-1 text-xs text-neutral-500">
              Livraison ~{product.deliveryDays} j
            </p>
          ) : null}
        </div>
        <div className="text-right">
          <p className="text-sm font-bold text-neutral-900">{formatted}</p>
          <div className="mt-0.5 flex items-center justify-end gap-0.5 text-xs text-amber-500">
            <Star className="size-3.5 fill-current" />
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
