"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ChevronDown, ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice, type Product } from "@/data/products";
import MagneticBuyButton from "./MagneticBuyButton";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function BenefitAccordion({ benefits }: { benefits: Product["benefits"] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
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
                  isOpen ? "text-accent" : "text-white"
                )}
              >
                {b.title}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-white/40 transition-transform duration-300",
                  isOpen && "rotate-180 text-accent"
                )}
              />
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-white/60">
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

export default function ProductView({ product }: { product: Product }) {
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
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/60 max-lg:bg-gradient-to-t max-lg:from-black max-lg:via-black/20 max-lg:to-black/40" />
        </div>
        <Link
          href="/shop"
          className="absolute left-6 top-24 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70 backdrop-blur-xl transition-colors hover:border-accent/50 hover:text-white md:left-10 md:top-28"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Shop
        </Link>
      </div>

      {/* Right — scrolling details */}
      <div className="relative lg:w-1/2">
        <div className="mx-auto max-w-xl px-6 py-16 md:px-12 lg:py-36">
          <p className="pv-stagger invisible mb-4 text-xs font-medium uppercase tracking-[0.35em] text-accent opacity-0">
            {product.tagline}
          </p>
          <h1 className="pv-stagger invisible text-5xl font-bold leading-[0.98] tracking-tighter opacity-0 md:text-6xl">
            {product.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="pv-stagger invisible mt-5 font-display text-3xl font-bold tracking-tighter text-accent opacity-0">
            {formatPrice(product.price)}
          </p>

          <p className="pv-stagger invisible mt-8 leading-relaxed text-white/70 opacity-0">
            {product.description}
          </p>

          <div className="pv-stagger invisible mt-10 opacity-0">
            <MagneticBuyButton
              onClick={handleAdd}
              className="px-10 py-5 text-base"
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
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/40">
              Why it works
            </p>
            <BenefitAccordion benefits={product.benefits} />
          </div>

          <div className="pv-stagger invisible mt-12 grid grid-cols-3 gap-4 text-center text-[11px] uppercase tracking-[0.15em] text-white/40 opacity-0">
            <div className="glass rounded-2xl px-3 py-4">Free shipping over $75</div>
            <div className="glass rounded-2xl px-3 py-4">30-day returns</div>
            <div className="glass rounded-2xl px-3 py-4">Clinician approved</div>
          </div>
        </div>
      </div>
    </section>
  );
}
