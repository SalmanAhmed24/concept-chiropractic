import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import CartDrawer from "@/components/shop/CartDrawer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALIGN — Chiropractic & Rehabilitation Physiotherapy",
  description:
    "Premium chiropractic care, post-operative rehabilitation and sports physiotherapy. Realign. Recover. Revitalize.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <CartDrawer />
      </body>
    </html>
  );
}
