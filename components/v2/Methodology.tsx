"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PHASES = [
  {
    step: "01",
    title: "Assessment",
    copy: "A full biomechanical work-up — posture mapping, gait analysis and orthopedic testing — so we treat causes, never just symptoms.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000",
  },
  {
    step: "02",
    title: "Alignment",
    copy: "Precise chiropractic adjustments and manual therapy restore joint mechanics and calm the nervous system.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000",
  },
  {
    step: "03",
    title: "Strengthening",
    copy: "Progressive loading rebuilds the muscle and tendon capacity that protects your new alignment under real-world stress.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2000",
  },
  {
    step: "04",
    title: "Maintenance",
    copy: "Periodic tune-ups and a personal movement program keep you performing — on the field, at the desk, for life.",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=2000",
  },
];

export default function MethodologyLight() {
  const scope = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const distance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".method-img").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".method-panel") as HTMLElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    },
    { scope }
  );

  return (
    <section id="method" ref={scope} className="relative overflow-hidden">
      <div ref={trackRef} className="flex h-screen w-max">
        {/* Intro panel */}
        <div className="method-panel flex h-screen w-screen shrink-0 items-center px-6 md:w-[60vw] md:px-16">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-cyan-700">
              The Method
            </p>
            <h2 className="text-5xl font-bold leading-[1.02] tracking-tighter text-slate-900 md:text-7xl">
              Your journey back to full strength
              <span className="text-cyan-600">.</span>
            </h2>
            <p className="mt-6 max-w-md text-slate-500">
              Four phases. One continuous plan. Keep scrolling — the timeline
              moves with you.
            </p>
          </div>
        </div>

        {PHASES.map((p) => (
          <div
            key={p.step}
            className="method-panel relative flex h-screen w-screen shrink-0 items-end overflow-hidden md:w-[75vw]"
          >
            {/* Parallax background, veiled in white mist */}
            <div className="method-img absolute -inset-x-[10%] inset-y-0">
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#f7f9fb] via-[#f7f9fb]/55 to-[#f7f9fb]/15" />

            {/* Content */}
            <div className="relative z-10 w-full p-8 md:p-16">
              <span className="block font-display text-[8rem] font-bold leading-none tracking-tighter text-cyan-600/25 md:text-[13rem]">
                {p.step}
              </span>
              <div className="-mt-6 max-w-xl rounded-3xl border border-slate-900/10 bg-white/75 p-8 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.3)] backdrop-blur-xl md:p-10">
                <h3 className="mb-3 text-4xl font-bold tracking-tighter text-slate-900 md:text-5xl">
                  {p.title}
                  <span className="text-cyan-600">.</span>
                </h3>
                <p className="leading-relaxed text-slate-600">{p.copy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
