"use client";

import { useEffect } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, hasFinePointer, prefersReducedMotion } from "@/lib/gsap";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

type Char = { el: HTMLElement; w: number; d: number };

/**
 * Letters near the pointer get thin and condensed (variable font wght + wdth axes),
 * easing back as the pointer leaves. Splitting happens in the DOM after mount
 * (GSAP SplitText) so server and client markup stay identical.
 *
 * @param selector  which descendants to split (defaults to the element itself)
 */
export function useProximity(
  ref: React.RefObject<HTMLElement | null>,
  { radius = 240, base = 700, min = 230, selector }: { radius?: number; base?: number; min?: number; selector?: string } = {},
) {
  useEffect(() => {
    const root = ref.current;
    // narrow screens wrap headlines; changing glyph widths there would re-wrap lines and jump
    if (!root || !hasFinePointer() || prefersReducedMotion() || window.innerWidth < 900) return;

    const targets = selector ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : [root];
    if (!targets.length) return;
    const split = SplitText.create(targets, { type: "words,chars", charsClass: "px", wordsClass: "w" });
    const chars: Char[] = (split.chars as HTMLElement[])
      .filter((el) => !el.closest(".serif"))
      .map((el) => ({ el, w: base, d: 100 }));

    let px = -9999, py = -9999, raf = 0, visible = false, idle = true;

    const tick = () => {
      let moving = false;
      for (const c of chars) {
        const r = c.el.getBoundingClientRect();
        const dist = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
        let t = Math.max(0, 1 - dist / radius);
        t = t * t * (3 - 2 * t);
        const tw = base - (base - min) * t;
        const td = 100 - 25 * t;
        c.w += (tw - c.w) * 0.18;
        c.d += (td - c.d) * 0.18;
        if (Math.abs(tw - c.w) > 0.5) moving = true;
        c.el.style.fontVariationSettings = `"wght" ${c.w.toFixed(0)}, "wdth" ${c.d.toFixed(1)}`;
      }
      if (moving) raf = requestAnimationFrame(tick);
      else idle = true;
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      if (visible && idle) { idle = false; raf = requestAnimationFrame(tick); }
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      split.revert();
    };
  }, [ref, radius, base, min, selector]);
}
