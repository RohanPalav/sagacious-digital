import type { Metadata } from "next";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import CloudSolutionsExperience from "./CloudSolutionsExperience";

export const metadata: Metadata = {
  title: "Cloud Solutions | Sagacious Digital",
  description:
    "Explore Sagacious Digital's cloud services, including cloud consulting, migration, infrastructure setup, hosting, security, backup and monitoring.",
};

export default function CloudSolutionsPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <CloudSolutionsExperience />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
