"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ChevronDown, ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice, type Product } from "@/data/products";
import MagneticBuyButton from "@/components/shop/MagneticBuyButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function BenefitAccordion({ benefits }: { benefits: Product["benefits"] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-slate-900/10 border-y border-slate-900/10">
      {benefits.map((b, i) => {
        const isOpen = open === i;
        return (
          <div key={b.title}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={cn(
                  "font-display text-lg font-bold tracking-tighter transition-colors duration-300",
                  isOpen ? "text-cyan-600" : "text-slate-900"
                )}
              >
                {b.title}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300",
                  isOpen && "rotate-180 text-cyan-600"
                )}
              />
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-slate-600">
                  {b.body}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ProductViewLight({ product }: { product: Product }) {
  const scope = useRef<HTMLElement>(null);
  const addToCart = useCartStore((s) => s.addToCart);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const [added, setAdded] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(
        ".pv-image",
        { scale: 1.25, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.4, ease: "expo.out" }
      ).fromTo(
        ".pv-stagger",
        { autoAlpha: 0, y: 34 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" },
        "-=1.0"
      );
    },
    { scope }
  );

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <section ref={scope} className="relative lg:flex">
      {/* Left — sticky, massive image */}
      <div className="relative h-[55vh] overflow-hidden lg:sticky lg:top-0 lg:h-screen lg:w-1/2">
        <div className="pv-image invisible relative h-full w-full opacity-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-[#f7f9fb]/70 max-lg:bg-gradient-to-t max-lg:from-[#f7f9fb] max-lg:via-white/10 max-lg:to-white/30" />
        </div>
        <Link
          href="/v2/shop"
          className="absolute left-6 top-24 z-10 flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-600 backdrop-blur-xl transition-colors hover:border-cyan-500/50 hover:text-slate-900 md:left-10 md:top-28"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Shop
        </Link>
      </div>

      {/* Right — scrolling details */}
      <div className="relative lg:w-1/2">
        <div className="mx-auto max-w-xl px-6 py-16 md:px-12 lg:py-36">
          <p className="pv-stagger invisible mb-4 text-xs font-medium uppercase tracking-[0.35em] text-cyan-700 opacity-0">
            {product.tagline}
          </p>
          <h1 className="pv-stagger invisible text-5xl font-bold leading-[0.98] tracking-tighter text-slate-900 opacity-0 md:text-6xl">
            {product.name}
            <span className="text-cyan-600">.</span>
          </h1>
          <p className="pv-stagger invisible mt-5 font-display text-3xl font-bold tracking-tighter text-cyan-600 opacity-0">
            {formatPrice(product.price)}
          </p>

          <p className="pv-stagger invisible mt-8 leading-relaxed text-slate-600 opacity-0">
            {product.description}
          </p>

          <div className="pv-stagger invisible mt-10 opacity-0">
            <MagneticBuyButton
              onClick={handleAdd}
              className="bg-cyan-600 px-10 py-5 text-base text-white shadow-[0_15px_40px_-12px_rgba(8,145,178,0.5)] hover:shadow-[0_0_50px_-8px_rgba(8,145,178,0.6)]"
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" /> Added
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" /> Add to Cart
                </>
              )}
            </MagneticBuyButton>
          </div>

          <div className="pv-stagger invisible mt-14 opacity-0">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              Why it works
            </p>
            <BenefitAccordion benefits={product.benefits} />
          </div>

          <div className="pv-stagger invisible mt-12 grid grid-cols-3 gap-4 text-center text-[11px] uppercase tracking-[0.15em] text-slate-500 opacity-0">
            <div className="rounded-2xl border border-slate-900/10 bg-white/70 px-3 py-4 shadow-[0_15px_40px_-25px_rgba(15,23,42,0.3)] backdrop-blur-xl">
              Free shipping over $75
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-white/70 px-3 py-4 shadow-[0_15px_40px_-25px_rgba(15,23,42,0.3)] backdrop-blur-xl">
              30-day returns
            </div>
            <div className="rounded-2xl border border-slate-900/10 bg-white/70 px-3 py-4 shadow-[0_15px_40px_-25px_rgba(15,23,42,0.3)] backdrop-blur-xl">
              Clinician approved
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
