"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/**
 * Button that gravitates toward the cursor while it hovers nearby.
 * The inner label moves a little further than the shell for depth.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const wrap = wrapper.current;
      const btn = button.current;
      const txt = label.current;
      if (!wrap || !btn || !txt) return;

      const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3" });
      const txtX = gsap.quickTo(txt, "x", { duration: 0.4, ease: "power3" });
      const txtY = gsap.quickTo(txt, "y", { duration: 0.4, ease: "power3" });

      const onMove = (e: MouseEvent) => {
        const { left, top, width, height } = wrap.getBoundingClientRect();
        const dx = e.clientX - (left + width / 2);
        const dy = e.clientY - (top + height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        txtX(dx * strength * 0.45);
        txtY(dy * strength * 0.45);
      };

      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.35)" });
        gsap.to(txt, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.35)" });
      };

      wrap.addEventListener("mousemove", onMove);
      wrap.addEventListener("mouseleave", onLeave);
      return () => {
        wrap.removeEventListener("mousemove", onMove);
        wrap.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: wrapper }
  );

  return (
    // Padded wrapper = the magnetic field around the button
    <div ref={wrapper} className="inline-block p-6">
      <a
        ref={button}
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-accent px-10 py-5 text-sm font-semibold text-black transition-shadow duration-300 hover:shadow-[0_0_60px_-10px_rgba(0,229,255,0.7)]",
          className
        )}
        {...props}
      >
        <span ref={label} className="inline-flex items-center gap-2">
          {children}
        </span>
      </a>
    </div>
  );
}
