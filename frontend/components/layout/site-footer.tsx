import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, Send, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const social = [
  { icon: X, href: "#", label: "X (Twitter)" },
  { icon: MessageCircle, href: "#", label: "WhatsApp" },
  { icon: Mail, href: "#", label: "Email" },
  { icon: Send, href: "#", label: "Newsletter" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              Restez informé des promos & nouveautés
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-600">
              Offres mode, chaussures, bijoux et tech — même catalogue que la page{" "}
              <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
                boutique
              </Link>
              . Livraison pensée pour l’Afrique centrale.
            </p>
            <form className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              <Input type="email" placeholder="Votre email" className="bg-white" />
              <Button type="submit" className="shrink-0 sm:w-auto">
                Envoyer
              </Button>
            </form>
          </div>
          <p className="text-sm leading-relaxed text-neutral-600 lg:text-right">
            NovaShop : e-commerce lifestyle multi-catégories (voir cahier des charges
            produit), conversion optimisée et paiements MTN MoMo / Orange Money.
          </p>
        </div>

        <section
          id="contact"
          className="mt-14 scroll-mt-24 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-10"
        >
          <h2 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
            Contact & aide
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600">
            Disponible sur toutes les pages du site. Support client, livraison et retours
            (objectif .docs : 2 agents au lancement, réponse cible moins de 30 min).
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                Icon: Phone,
                label: "Téléphone",
                value: "+237 …",
              },
              {
                Icon: MessageCircle,
                label: "WhatsApp",
                value: "Support & commandes",
              },
              {
                Icon: Mail,
                label: "Email",
                value: "contact@novashop.cm",
              },
              {
                Icon: MapPin,
                label: "Zone",
                value: "Cameroun & Afrique centrale",
              },
            ].map(({ Icon, label, value }) => (
              <div
                key={label}
                className="flex min-h-[4.5rem] items-center gap-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-4"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-neutral-200/80">
                  <Icon className="size-5 text-nova-800" aria-hidden />
                </span>
                <div className="min-w-0 flex flex-1 flex-col justify-center gap-0.5 text-left">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                    {label}
                  </p>
                  <p className="text-sm font-semibold leading-snug text-neutral-900">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-col gap-10 border-t border-neutral-200 pt-10 md:flex-row md:justify-between">
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-neutral-900">À propos</p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link href="/inspiration" className="hover:text-nova-900">
                    Inspirations
                  </Link>
                </li>
                <li>
                  <Link href="/nouveautes" className="hover:text-nova-900">
                    Nouveautés
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-nova-900">
                    Boutique
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900">Support</p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <Link href="#contact" className="hover:text-nova-900">
                    Livraison
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-nova-900">
                    Retours
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-nova-900">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex gap-3 md:justify-end">
            {social.map(({ icon: Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full bg-neutral-900 text-white transition hover:bg-neutral-800"
              >
                <Icon className="size-5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NovaShop. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-neutral-900">
              CGV
            </Link>
            <Link href="#" className="hover:text-neutral-900">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
