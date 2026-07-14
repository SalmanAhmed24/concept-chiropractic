"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";

const SpineCanvasLight = dynamic(() => import("./SpineCanvas"), {
  ssr: false,
});

gsap.registerPlugin(useGSAP);

const LINES = ["Realign.", "Recover.", "Revitalize."];

export default function HeroLight() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(".hero-line", {
        y: 0,
        yPercent: 0,
        duration: 1.3,
        stagger: 0.14,
        ease: "expo.out",
      })
        .fromTo(
          ".hero-fade",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out" },
          "-=0.7"
        )
        .to(
          ".hero-canvas",
          { autoAlpha: 1, duration: 1.6, ease: "power2.inOut" },
          "-=1.2"
        );
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 md:pt-32"
    >
      {/* Soft daylight washes */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_72%_45%,rgba(34,211,238,0.16),transparent_65%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_15%_20%,rgba(255,255,255,0.9),transparent_70%)]"
      />

      {/* 3D glass spine */}
      <div className="absolute inset-0 max-md:opacity-40 md:left-[38%]">
        <div className="hero-canvas invisible h-full w-full opacity-0">
          <SpineCanvasLight />
        </div>
      </div>

      {/* Typography */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <p className="hero-fade invisible mb-6 text-xs font-medium uppercase tracking-[0.35em] text-cyan-700 opacity-0">
          Chiropractic &amp; Rehabilitation Physiotherapy
        </p>

        <h1 className="text-[clamp(3rem,min(9vw,15vh),8.5rem)] font-bold leading-[0.95] tracking-tighter text-slate-900">
          {LINES.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span className="hero-line block [transform:translateY(110%)]">
                {line === "Revitalize." ? (
                  <>
                    Revitali<span className="text-cyan-600">z</span>e
                    <span className="text-cyan-600">.</span>
                  </>
                ) : (
                  line
                )}
              </span>
            </span>
          ))}
        </h1>

        <p className="hero-fade invisible mt-8 max-w-md text-base leading-relaxed text-slate-500 opacity-0 md:text-lg">
          Precision spinal care and performance rehabilitation, engineered
          around your body. Trusted by elite athletes and everyday movers.
        </p>

        <div className="hero-fade invisible mt-10 flex items-center gap-6 opacity-0">
          <a
            href="#services"
            className="rounded-full bg-cyan-600 px-8 py-4 text-sm font-semibold text-white shadow-[0_15px_40px_-12px_rgba(8,145,178,0.5)] transition-transform duration-300 hover:scale-105"
          >
            Start Your Recovery
          </a>
          <a
            href="#method"
            className="rounded-full border border-slate-900/10 bg-white/70 px-8 py-4 text-sm font-medium text-slate-600 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-500/50 hover:text-slate-900"
          >
            Our Method
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-fade invisible absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-400 opacity-0">
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        Scroll
      </div>
    </section>
  );
}
