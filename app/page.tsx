import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LocationSection } from "@/components/sections/location-section";
import { NostalgiaSection } from "@/components/sections/nostalgia-section";
import { getFeaturedProducts } from "@/lib/data/products";
import { getFeaturedServices } from "@/lib/data/services";

export default async function Home() {
  const [featuredProducts, featuredServices] = await Promise.all([
    getFeaturedProducts(),
    getFeaturedServices(),
  ]);

  return (
    <main>
      <HeroSection />
      <FeaturedServicesSection services={featuredServices} />
      <FeaturedProductsSection products={featuredProducts} />
      <NostalgiaSection />
      <LocationSection />
      <FinalCtaSection />
    </main>
  );
}
