import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InspirationGallery } from "@/components/home/inspiration-gallery";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Inspirations",
  description:
    "Looks, ambiances et idées style — NovaShop mode, accessoires et lifestyle.",
};

export default function InspirationPage() {
  return (
    <div className="bg-neutral-50">
      <section className="relative h-[min(30vh,320px)] w-full overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Inspirations
          </h1>
          <p className="mt-3 max-w-lg text-sm text-white/85 sm:text-base">
            Parcourez les visuels puis retrouvez les produits dans la{" "}
            <Link href="/shop" className="font-semibold underline underline-offset-2">
              boutique
            </Link>
            .
          </p>
          <Button
            asChild
            className="mt-6 bg-white text-nova-900 hover:bg-neutral-100"
          >
            <Link href="/shop">Ouvrir le catalogue</Link>
          </Button>
        </div>
      </section>

      <div className="mx-auto max-w-7xl pb-16 pt-4 sm:pb-20">
        <InspirationGallery className="py-8 sm:py-10" />
      </div>
    </div>
  );
}
