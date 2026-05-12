"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target.getTime() - now);
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;

  return { days, hours, mins, secs };
}

const SALE_DURATION_MS =
  2 * 86400000 + 7 * 3600000 + 24 * 60000 + 45 * 1000;

export function SuperSaleBanner() {
  const [end] = useState(
    () => new Date(Date.now() + SALE_DURATION_MS),
  );
  const { days, hours, mins, secs } = useCountdown(end);

  const cells = [
    { label: "Jours", value: days },
    { label: "Heures", value: hours },
    { label: "Min", value: mins },
    { label: "Sec", value: secs },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-nova-900 via-nova-800 to-nova-900 p-6 text-white shadow-2xl ring-1 ring-white/10 sm:p-10 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-nova-gold">
            Offre flash
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Pack chaussures + accessoire
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/75">
            Exemple de bundle multi-catégories NovaShop — quantités limitées, même logique
            promo que sur le catalogue (.docs).
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {cells.map((c) => (
              <div
                key={c.label}
                className="flex min-w-[4.5rem] flex-col items-center rounded-2xl bg-white/10 px-3 py-2 text-center backdrop-blur"
              >
                <span className="text-2xl font-bold tabular-nums">
                  {String(c.value).padStart(2, "0")}
                </span>
                <span className="text-[10px] uppercase tracking-wide text-white/60">
                  {c.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            <div>
              <p className="text-sm text-white/60 line-through">
                {formatPrice(135000)}
              </p>
              <p className="text-3xl font-bold text-nova-gold">{formatPrice(94900)}</p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-white text-nova-900 hover:bg-neutral-100"
            >
              <Link href="/nouveautes">Voir les nouveautés</Link>
            </Button>
          </div>
        </div>

        <div className="relative mt-8 flex justify-center lg:mt-0">
          <div className="relative aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-full bg-nova-gold/10 blur-3xl" />
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
              alt="Offre chaussures"
              fill
              className="object-contain drop-shadow-2xl"
              sizes="(max-width: 1024px) 80vw, 400px"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
