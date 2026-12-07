
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import TechnologyExperience from "./TechnologyExperience";

export const metadata: Metadata = {
  title: "Technology | Sagacious Digital",
  description:
    "Explore the technologies and development tools used across frontend, backend, database, cloud, mobile, DevOps and artificial intelligence domains at Sagacious Digital.",
  keywords: [
    "Sagacious Digital technology",
    "Frontend development technologies",
    "Backend development technologies",
    "Cloud computing",
    "Mobile development",
    "DevOps",
    "Artificial intelligence",
    "Software development stack",
  ],
};

export default function TechnologyPage() {
  return (
    <>
      <Header />

      <main className="flex-1 overflow-hidden bg-[#EEF4F6]">
        <TechnologyExperience />
      </main>

      <Footer />

      <ScrollToTop />
    </>
  );
}
