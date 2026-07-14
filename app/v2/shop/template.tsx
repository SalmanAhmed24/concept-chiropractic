"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Re-mounts on every navigation within /v2/shop, giving each page a
 * GSAP-powered entrance without touching the persistent layout
 * (Lenis, cart drawer) around it.
 */
export default function ShopTemplateLight({
  children,
}: {
  children: React.ReactNode;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        scope.current,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}
