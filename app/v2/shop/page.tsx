import type { Metadata } from "next";
import NavLight from "@/components/v2/Nav";
import FooterLight from "@/components/v2/Footer";
import ShopGridLight from "@/components/v2/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Apothecary & Gear — ALIGN Store (Light Edition)",
  description:
    "Clinician-selected recovery gear and formulas: ergonomic pillows, percussive therapy, magnesium and collagen. The ALIGN home protocol.",
};

export default function ShopPageLight() {
  return (
    <main className="bg-[#f7f9fb] text-slate-900">
      <NavLight />
      <ShopGridLight />
      <FooterLight />
    </main>
  );
}
