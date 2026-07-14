"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "./ProductCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ShopGrid() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Header reveal on load
      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(".shop-line", {
        y: 0,
        yPercent: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "expo.out",
      }).fromTo(
        ".shop-fade",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
        "-=0.6"
      );

      // Cards rise in as they enter the viewport
      gsap.fromTo(
        ".product-card",
        { y: 80, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".shop-grid", start: "top 82%" },
        }
      );
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      className="relative mx-auto min-h-screen max-w-7xl px-6 pb-32 pt-36 md:px-12 md:pt-44"
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(ellipse_50%_80%_at_50%_-10%,rgba(0,229,255,0.1),transparent_70%)]"
      />

      <header className="relative mb-16 md:mb-24">
        <p className="shop-fade invisible mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent opacity-0">
          The ALIGN Store
        </p>
        <h1 className="text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.95] tracking-tighter">
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="shop-line block [transform:translateY(110%)]">
              Apothecary
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="shop-line block [transform:translateY(110%)]">
              &amp; Gear<span className="text-accent">.</span>
            </span>
          </span>
        </h1>
        <p className="shop-fade invisible mt-6 max-w-md text-white/60 opacity-0">
          The recovery tools and clinical formulas we prescribe in the clinic —
          now available for your home protocol.
        </p>
      </header>

      <div className="shop-grid relative grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
