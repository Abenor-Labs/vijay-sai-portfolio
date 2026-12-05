"use client";

import { useEffect, useRef } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "@/lib/gsap";

/** Ring + dot cursor. Grows over links; shows a label from `data-cursor`. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const r = ring.current!, d = dot.current!;
    gsap.set([r, d], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "none" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "none" });

    const move = (e: PointerEvent) => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, input, textarea, .chip");
      r.classList.remove("is-hover", "is-label");
      if (!t) return;
      if (t.dataset.cursor) {
        if (label.current) label.current.textContent = t.dataset.cursor;
        r.classList.add("is-label");
      } else r.classList.add("is-hover");
    };
    const leave = () => gsap.to([r, d], { opacity: 0, duration: 0.3 });
    const enter = () => gsap.to([r, d], { opacity: 1, duration: 0.3 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={ring} aria-hidden="true"><span ref={label}>View</span></div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
