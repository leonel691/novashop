"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

export function ShopExploreRow() {
  const picks = products.slice(2, 6);
  return (
    <section className="mt-16 border-t border-neutral-200 pt-12">
      <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl">
        Explorez nos recommandations
      </h2>
      <div className="mt-6 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:thin]">
        {picks.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="relative w-[min(72vw,280px)] shrink-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm"
          >
            <Link href={`/shop?p=${p.slug}`} className="block">
              <div className="relative aspect-[5/4]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="280px"
                />
              </div>
              <div className="p-4">
                <p className="font-semibold text-neutral-900">{p.name}</p>
                <p className="mt-1 text-sm font-bold text-neutral-800">
                  {formatPrice(p.price, p.currency)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
