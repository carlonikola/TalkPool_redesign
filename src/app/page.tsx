import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { InvestorTicker } from "@/components/InvestorTicker";
import { ServicesSection } from "@/components/ServicesSection";
import { StatsSection } from "@/components/StatsSection";
import { SustainabilitySection } from "@/components/SustainabilitySection";
import { TechSection } from "@/components/TechSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { AIChatbot } from "@/components/AIChatbot";

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <InvestorTicker />
      <ServicesSection />
      <StatsSection />
      <SustainabilitySection />
      <TechSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <AIChatbot />
    </main>
  );
}
