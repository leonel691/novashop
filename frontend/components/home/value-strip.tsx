"use client";

import { Clock, Headphones, ShieldCheck, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const items = [
  {
    icon: Truck,
    title: "Livraison fiable",
    desc: "Partenaires locaux, suivi de commande et estimation à la caisse.",
  },
  {
    icon: ShieldCheck,
    title: "Paiements mobiles",
    desc: "MTN Mobile Money & Orange Money — confirmation sécurisée.",
  },
  {
    icon: Headphones,
    title: "Support réactif",
    desc: "WhatsApp, email et aide intégrée (objectif moins de 30 min au lancement).",
  },
  {
    icon: Clock,
    title: "Retours 14 jours",
    desc: "Politique retours conforme aux règles métier NovaShop.",
  },
];

export function ValueStrip() {
  return (
    <section className="relative z-10 px-4 sm:px-6 lg:px-8" aria-label="Avantages NovaShop">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="min-w-0"
          >
            <Card className="h-full border-neutral-200/90 shadow-md">
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:gap-4 sm:p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-nova-900 text-nova-gold sm:mt-0.5">
                  <item.icon className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug text-neutral-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
