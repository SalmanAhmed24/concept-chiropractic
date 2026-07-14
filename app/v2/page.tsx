import type { Metadata } from "next";
import NavLight from "@/components/v2/Nav";
import HeroLight from "@/components/v2/Hero";
import ServicesLight from "@/components/v2/Services";
import MethodologyLight from "@/components/v2/Methodology";
import FooterLight from "@/components/v2/Footer";

export const metadata: Metadata = {
  title: "ALIGN — Chiropractic & Rehabilitation (Light Edition)",
  description:
    "Premium chiropractic care, post-operative rehabilitation and sports physiotherapy. Realign. Recover. Revitalize.",
};

export default function HomeLight() {
  return (
    <main className="bg-[#f7f9fb] text-slate-900">
      <NavLight />
      <HeroLight />
      <ServicesLight />
      <MethodologyLight />
      <FooterLight />
    </main>
  );
}
