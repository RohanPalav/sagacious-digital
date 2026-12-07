import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ArtificialIntelligenceExperience from "./ArtificialIntelligenceExperience";

export const metadata: Metadata = {
  title: "Artificial Intelligence Solutions | Sagacious Digital",
  description:
    "Explore Sagacious Digital's AI services, including AI integration, chatbots, workflow automation, AI-powered applications, data analytics and intelligent document processing.",
};

export default function ArtificialIntelligencePage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <ArtificialIntelligenceExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
