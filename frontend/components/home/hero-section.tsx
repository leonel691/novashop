"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { buildAuthHref } from "@/lib/auth-redirect";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-nova-900 pb-20 pt-8 text-white sm:pb-24 sm:pt-12">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.15),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-nova-gold">
              NovaShop — lifestyle
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Mode, chaussures, bijoux
              <span className="block text-white/95">tech & accessoires</span>
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/75 sm:text-lg">
              Une boutique pensée pour le Cameroun et l’Afrique centrale : catalogue
              varié, paiements MTN MoMo & Orange Money, livraison suivie (voir .docs).
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-white text-nova-900 hover:bg-neutral-100">
                <Link href={buildAuthHref({ mode: "signup", next: "/shop" })}>
                  Voir la boutique
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="border border-white/30 text-white hover:bg-white/10"
              >
                <Link href={buildAuthHref({ mode: "signup", next: "/inspiration" })}>
                  Tendances & looks
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative mx-auto aspect-[4/3] max-w-lg lg:max-w-none">
              <div className="absolute -bottom-6 left-4 right-4 h-24 rounded-[2rem] bg-nova-gold/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl ring-1 ring-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85"
                  alt="Sélection mode et accessoires"
                  width={900}
                  height={700}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div className="absolute -left-4 top-1/4 hidden max-w-[140px] rounded-2xl border border-white/20 bg-white/10 p-3 text-left shadow-lg backdrop-blur-md sm:block">
                <p className="text-xs text-white/70">Mix catalogue</p>
                <p className="text-lg font-bold text-nova-gold">70 % local</p>
                <p className="text-[10px] text-white/60">Objectif assortiment MVP</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
