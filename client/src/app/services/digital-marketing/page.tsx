import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import DigitalMarketingExperience from "./DigitalMarketingExperience";

export const metadata: Metadata = {
  title: "Digital Marketing | Sagacious Digital",
  description:
    "Explore Sagacious Digital's creative and digital marketing services, including AV production, animation, photography, events, exhibitions, multimedia, print design and digital campaigns.",
};

export default function DigitalMarketingPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <DigitalMarketingExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}