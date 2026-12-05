"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useProximity } from "@/components/motion/proximity";

export function CtaTitle({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useProximity(ref, { base: 800, min: 200, radius: 320 });
  useGSAP(() => {
    if (!ref.current || prefersReducedMotion()) return;
    // transform only: animating letter-spacing reflows the lines and makes them jump
    gsap.fromTo(ref.current, { scale: 0.86, opacity: 0.4 }, {
      scale: 1, opacity: 1, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: true },
    });
  }, { scope: ref });
  return <h2 className="cta__title" ref={ref}>{children}</h2>;
}
