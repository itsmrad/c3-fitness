import { HeroSection } from "@/components/hero-section";
import { MetricsPanel } from "@/components/metrics-panel";
import { FacilityGrid } from "@/components/facility-grid";
import { PricingSection } from "@/components/pricing-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <main className="flex flex-col w-full overflow-hidden">
      <HeroSection />
      <MetricsPanel />
      <FacilityGrid />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
