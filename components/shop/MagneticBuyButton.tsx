"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/**
 * Magnetic <button> for cart actions — same gravitational hover feel as
 * the site's MagneticButton, but a real button with onClick support.
 */
export default function MagneticBuyButton({
  children,
  className,
  fieldClassName,
  strength = 0.3,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  strength?: number;
  fieldClassName?: string;
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const wrap = wrapper.current;
      const btn = button.current;
      if (!wrap || !btn) return;

      const xTo = gsap.quickTo(btn, "x", { duration: 0.45, ease: "power3" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.45, ease: "power3" });

      const onMove = (e: MouseEvent) => {
        const { left, top, width, height } = wrap.getBoundingClientRect();
        xTo((e.clientX - (left + width / 2)) * strength);
        yTo((e.clientY - (top + height / 2)) * strength);
      };
      const onLeave = () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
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
    <div ref={wrapper} className={cn("inline-block p-3", fieldClassName)}>
      <button
        ref={button}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-black transition-shadow duration-300 hover:shadow-[0_0_50px_-10px_rgba(0,229,255,0.7)] disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
