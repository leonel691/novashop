"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { products } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export function BestsellerSwiper() {
  const swiperRef = useRef<SwiperType | null>(null);
  const list = products.filter((p) => p.rating >= 4.8).slice(0, 6);

  return (
    <section className="border-y border-neutral-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Best-sellers
            </h2>
            <p className="mt-2 text-neutral-600">
              Les coups de cœur clients — carrousel Swiper avec navigation.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="rounded-full border-neutral-300"
              aria-label="Précédent"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="rounded-full border-neutral-300"
              aria-label="Suivant"
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </div>

        <div className="relative mt-10">
          <Swiper
            spaceBetween={20}
            slidesPerView={1.15}
            onSwiper={(s) => {
              swiperRef.current = s;
            }}
            breakpoints={{
              640: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3.1 },
            }}
          >
            {list.map((p) => (
              <SwiperSlide key={p.id}>
                <Link
                  href={`/shop?p=${p.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 shadow-sm transition hover:shadow-md"
                >
                  <div className="relative aspect-[5/4] bg-neutral-100">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="320px"
                    />
                    {p.deliveryDays ? (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-800 shadow">
                        Livraison ~{p.deliveryDays} j
                      </span>
                    ) : null}
                  </div>
                  <div className="space-y-2 p-4">
                    <p className="line-clamp-2 font-semibold text-neutral-900">
                      {p.name}
                    </p>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="size-4 fill-current" />
                      <span className="text-sm font-medium text-neutral-800">
                        {p.rating}
                      </span>
                      <span className="text-xs text-neutral-500">
                        ({p.reviews} avis)
                      </span>
                    </div>
                    <p className="text-lg font-bold text-neutral-900">
                      {formatPrice(p.price, p.currency)}
                    </p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
