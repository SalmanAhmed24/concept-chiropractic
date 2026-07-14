"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import MagneticButton from "../MagneticButton";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FooterLight() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".footer-line",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: scope.current, start: "top 65%" },
        }
      );
      gsap.fromTo(
        ".footer-fade",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 55%" },
        }
      );
    },
    { scope }
  );

  return (
    <footer ref={scope} className="relative overflow-hidden pt-32 md:pt-44">
      {/* Cyan mist floor */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(ellipse_70%_90%_at_50%_110%,rgba(34,211,238,0.18),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <p className="footer-fade invisible mb-6 text-xs font-medium uppercase tracking-[0.35em] text-cyan-700">
          Ready when you are
        </p>

        <h2 className="text-[clamp(3rem,11vw,11rem)] font-bold leading-[0.92] tracking-tighter text-slate-900">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="footer-line block">BOOK YOUR</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="footer-line block">
              SESSION<span className="text-cyan-600">.</span>
            </span>
          </span>
        </h2>

        <div className="footer-fade invisible mt-4 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-sm text-slate-500">
            First visit includes a complete assessment and a personal treatment
            roadmap. No referrals needed.
          </p>
          <MagneticButton
            href="mailto:hello@alignclinic.com"
            className="bg-cyan-600 text-white hover:shadow-[0_0_60px_-10px_rgba(8,145,178,0.6)]"
          >
            Contact Us <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        {/* Info bar */}
        <div className="footer-fade invisible mt-20 grid gap-8 border-t border-slate-900/10 py-12 text-sm text-slate-500 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
            <p>
              1200 Harbor Boulevard, Suite 300
              <br />
              San Diego, CA 92101
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
            <p>
              (619) 555-0142
              <br />
              hello@alignclinic.com
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
            <p>
              Mon – Fri · 7:00 – 19:00
              <br />
              Sat · 8:00 – 14:00
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-900/10 py-8 text-xs text-slate-400">
          <span className="font-display text-base font-bold tracking-tighter text-slate-900">
            ALIGN<span className="text-cyan-600">⁺</span>
          </span>
          <span>© 2026 Align Clinic. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
