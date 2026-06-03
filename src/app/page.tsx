import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero-section";
import ServicesSection from "@/components/sections/services-section";
import BenefitsSection from "@/components/sections/benefits-section";
import ProductsSection from "@/components/sections/products-section";
import ProcessSection from "@/components/sections/process-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import InstagramSection from "@/components/sections/instagram-section";
import CTASection from "@/components/sections/cta-section";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-primary selection:text-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <ProductsSection />
      <ProcessSection />
      <TestimonialsSection />
      <InstagramSection />
      <CTASection />
      <Footer />
    </main>
  );
}
