import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ShopGrid from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Apothecary & Gear — ALIGN Store",
  description:
    "Clinician-selected recovery gear and formulas: ergonomic pillows, percussive therapy, magnesium and collagen. The ALIGN home protocol.",
};

export default function ShopPage() {
  return (
    <main>
      <Nav />
      <ShopGrid />
      <Footer />
    </main>
  );
}
