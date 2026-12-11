import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CatalogSection } from "@/components/CatalogSection";
import { BundlesSection } from "@/components/BundlesSection";
import { FeaturesAndSteps } from "@/components/FeaturesAndSteps";
import { TestimonialsAndFaq } from "@/components/TestimonialsAndFaq";
import { LocationSection } from "@/components/LocationSection";
import { FooterAndFloatingWa } from "@/components/FooterAndFloatingWa";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#F4F7FA]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <CatalogSection />
          <BundlesSection />
          <FeaturesAndSteps />
          <TestimonialsAndFaq />
          <LocationSection />
        </main>
        <FooterAndFloatingWa />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
