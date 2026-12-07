import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import ServicesExperience from "./ServicesExperience";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Sagacious Digital's software, hardware and IT, artificial intelligence, cloud, mobile application and digital marketing services.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="relative flex-1 overflow-hidden bg-[#F0F8F8]">
        <ServicesExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
