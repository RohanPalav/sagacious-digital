import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import HardwareITExperience from "./HardwareITExperience";

export const metadata: Metadata = {
  title: "Hardware & IT Solutions | Sagacious Digital",
  description:
    "Explore Sagacious Digital's hardware and IT services, including hardware procurement, networking, IT infrastructure, installation, maintenance and technical support.",
};

export default function HardwareITPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <HardwareITExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
