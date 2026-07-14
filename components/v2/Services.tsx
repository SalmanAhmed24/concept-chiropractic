"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Bone,
  HeartPulse,
  Dumbbell,
  PersonStanding,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICES = [
  {
    title: "Spinal Adjustments",
    tag: "01 / Chiropractic",
    copy: "Targeted, evidence-based adjustments that restore joint motion, decompress nerves and relieve chronic pain at its source.",
    icon: Bone,
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1600",
  },
  {
    title: "Post-Op Rehab",
    tag: "02 / Recovery",
    copy: "Structured post-surgical programs that rebuild strength and range of motion — safely, progressively, measurably.",
    icon: HeartPulse,
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1600",
  },
  {
    title: "Sports Physiotherapy",
    tag: "03 / Performance",
    copy: "Return-to-play protocols and injury prevention for competitive athletes, from weekend racers to professionals.",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600",
  },
  {
    title: "Posture Correction",
    tag: "04 / Alignment",
    copy: "Desk-body syndrome, reversed. Postural re-education and movement coaching for a taller, pain-free everyday.",
    icon: PersonStanding,
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600",
  },
];

export default function ServicesLight() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".service-heading",
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        ".service-card",
        { y: 90, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".service-grid", start: "top 78%" },
        }
      );
    },
    { scope }
  );

  return (
    <section
      id="services"
      ref={scope}
      className="relative mx-auto max-w-7xl px-6 py-32 md:px-12 md:py-44"
    >
      <div className="service-heading mb-16 md:mb-24">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-cyan-700">
          What We Treat
        </p>
        <h2 className="max-w-3xl text-5xl font-bold tracking-tighter text-slate-900 md:text-7xl">
          Clinical care, without the clinical feel
          <span className="text-cyan-600">.</span>
        </h2>
      </div>

      <div className="service-grid grid gap-5 md:grid-cols-2">
        {SERVICES.map((s) => (
          <article
            key={s.title}
            className="service-card group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-900/10 bg-white/70 p-8 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl transition-all duration-500 ease-out hover:scale-[1.03] hover:border-cyan-500/50 hover:shadow-[0_30px_80px_-25px_rgba(8,145,178,0.4)] md:p-10"
          >
            {/* Image reveal on hover — washed in white mist so text stays dark */}
            <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="scale-110 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/70 to-white/25" />
            </div>

            <div className="relative flex items-start justify-between">
              <s.icon
                className="h-10 w-10 text-cyan-600 transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
              <span className="text-xs uppercase tracking-[0.25em] text-slate-400 transition-colors duration-500 group-hover:text-cyan-700">
                {s.tag}
              </span>
            </div>

            <div className="relative">
              <h3 className="mb-3 flex items-center gap-3 text-3xl font-bold tracking-tighter text-slate-900 md:text-4xl">
                {s.title}
                <ArrowUpRight className="h-6 w-6 text-cyan-600 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
              </h3>
              <p className="max-w-sm text-sm leading-relaxed text-slate-500 transition-colors duration-500 group-hover:text-slate-700">
                {s.copy}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
