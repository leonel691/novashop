"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { inspirations } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type InspirationGalleryProps = {
  className?: string;
};

export function InspirationGallery({ className }: InspirationGalleryProps) {
  return (
    <section
      className={cn(
        "mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Looks & idées style — sélection NovaShop
        </h2>
        <p className="max-w-sm text-sm text-neutral-600">
          Tenues, accessoires et ambiance boutique. Faites défiler pour parcourir les
          visuels — tout mène au même catalogue sur la page{" "}
          <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
            boutique
          </Link>
          .
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-12 md:auto-rows-[170px]">
        {inspirations.slice(0, 4).map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.45 }}
            className={cn(
              "relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm ring-1 ring-black/5",
              i === 0 && "h-56 sm:h-72 md:col-span-6 md:row-span-2 md:h-auto",
              i === 1 && "h-56 sm:h-72 md:col-span-4 md:row-span-2 md:h-auto",
              i === 2 && "h-40 sm:h-44 md:col-span-2 md:row-span-1 md:h-auto",
              i === 3 && "h-40 sm:h-44 md:col-span-2 md:row-span-1 md:h-auto",
            )}
          >
            <Image
              src={src}
              alt={`Inspiration mode ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </motion.div>
        ))}
        <div className="mt-2 md:col-span-12 md:mt-0">
          <Link
            href="/shop"
            className="inline-flex items-center rounded-full bg-nova-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-nova-800"
          >
            Explorer la boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
