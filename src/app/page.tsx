import { AboutSection } from "@/components/about-section";
import { CertificationsSection } from "@/components/certifications-section";
import { ContactSection } from "@/components/contact-section";
import { FAQSection } from "@/components/faq-section";
import { FloatingActions } from "@/components/floating-actions";
import { Footer } from "@/components/footer";
import { GlobalPresenceSection } from "@/components/global-presence-section";
import { HeroSection } from "@/components/hero-section";
import { IndustriesSection } from "@/components/industries-section";
import { LoadingScreen } from "@/components/loading-screen";
import { MaterialsSection } from "@/components/materials-section";
import { Navbar } from "@/components/navbar";
import { ProcessSection } from "@/components/process-section";
import { StatsSection } from "@/components/stats-section";
import { SustainabilitySection } from "@/components/sustainability-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { TrustSection } from "@/components/trust-section";
import { WhyChooseSection } from "@/components/why-choose-section";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <AboutSection />
        <ProcessSection />
        <MaterialsSection />
        <WhyChooseSection />
        <GlobalPresenceSection />
        <IndustriesSection />
        <SustainabilitySection />
        <StatsSection />
        <TestimonialsSection />
        <CertificationsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
