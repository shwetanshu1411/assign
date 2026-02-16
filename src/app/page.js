import HeroSection from "@/components/Herosection";
import BundlesSection from "@/components/BundlesSection";
import { products } from "@/data/products";
import TestimonialSection from "@/components/TestimonialSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
       <BundlesSection products={products} />
       <TestimonialSection/>
    </>
  );
}
