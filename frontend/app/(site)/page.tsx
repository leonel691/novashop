import { HeroSection } from "@/components/home/hero-section";
import { ValueStrip } from "@/components/home/value-strip";
import { CategoryPromoGrid } from "@/components/home/category-promo-grid";
import { CatalogPreviewSection } from "@/components/home/catalog-preview";
import { SuperSaleBanner } from "@/components/home/super-sale-banner";
import { BestsellerSwiper } from "@/components/home/bestseller-swiper";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="bg-neutral-50 pt-6 sm:pt-10">
        <ValueStrip />
      </div>
      <CategoryPromoGrid />
      <CatalogPreviewSection />
      <SuperSaleBanner />
      <BestsellerSwiper />
      <TestimonialsSection />
    </>
  );
}
