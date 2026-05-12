import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { catalogHighlights } from "@/lib/mock-data";

const cardMin =
  "min-h-[260px] sm:min-h-[280px] lg:min-h-0 lg:h-full lg:min-h-[22rem]";

export function CategoryPromoGrid() {
  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Le catalogue NovaShop
        </h2>
        <p className="mt-2 text-neutral-600">
          Vêtements, chaussures, bijoux, accessoires et tech — mêmes filtres que dans la{" "}
          <Link href="/shop" className="font-semibold text-nova-800 underline-offset-2 hover:underline">
            boutique
          </Link>
          .
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4 lg:items-stretch lg:gap-5">
        <div className="grid min-h-0 gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3 lg:items-stretch">
          {catalogHighlights.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?cat=${cat.slug}`}
              className={`group relative flex flex-col overflow-hidden rounded-3xl bg-neutral-900 shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${cardMin}`}
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover object-center transition duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
              <div className="relative mt-auto flex flex-col p-5 pt-12 text-white sm:p-6 sm:pt-16">
                <h3 className="text-xl font-bold drop-shadow-sm sm:text-2xl">{cat.title}</h3>
                <ul className="mt-2 space-y-0.5 text-sm text-white/90">
                  {cat.subs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-nova-gold backdrop-blur-sm transition group-hover:bg-white/20">
                  Ouvrir dans la boutique
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div
          className={`flex flex-col justify-center rounded-3xl bg-nova-900 p-8 text-white shadow-lg ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${cardMin}`}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-nova-gold">
            Offre lancement
          </p>
          <h3 className="mt-3 text-3xl font-bold leading-tight">
            Jusqu’à
            <span className="block text-5xl text-nova-gold">30%</span>
            sur une sélection
          </h3>
          <p className="mt-4 text-sm text-white/75">
            Mode, chaussures et accessoires — quantités limitées. Prix affichés en{" "}
            <span className="font-semibold text-white">XAF</span>.
          </p>
          <Link
            href="/nouveautes"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-nova-gold px-5 py-2.5 text-sm font-bold text-nova-950 transition hover:scale-[1.02] hover:bg-[#e0bd4a] active:scale-[0.98]"
          >
            Voir les nouveautés
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
