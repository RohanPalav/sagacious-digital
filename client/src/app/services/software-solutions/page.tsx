import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import SoftwareSolutionsExperience from "./SoftwareSolutionsExperience";

export const metadata: Metadata = {
  title: "Software Solutions | Sagacious Digital",
  description:
    "Explore Sagacious Digital's software solutions, including website development, web applications, custom software, CRM and ERP systems, e-commerce and API integration.",
};

export default function SoftwareSolutionsPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <SoftwareSolutionsExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
