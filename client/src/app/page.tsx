import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import TechnologySection from "@/components/sections/TechnologySection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import CorePrinciplesSection from "@/components/sections/CorePrinciplesSection";
import ContactCTASection from "@/components/sections/ContactCTASection";
import FAQSection from "@/components/sections/FAQSection";

export default function Home() {
  return (
    <>
      <div id="top" className="absolute top-0" aria-hidden="true" />

      <Header />

      <main>
        <HeroSection />

        <AboutSection />

        <ServicesSection />

        <TechnologySection />

        <div id="why-choose-us" className="scroll-mt-24">
          <WhyChooseUsSection />
        </div>

        <CorePrinciplesSection />

        <div id="faq" className="scroll-mt-24">
          <FAQSection />
        </div>

        <div id="contact" className="scroll-mt-24">
          <ContactCTASection />
        </div>
      </main>

      <Footer />

      <ScrollToTop />
    </>
  );
}
