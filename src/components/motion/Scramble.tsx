"use client";

import { useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

/** Text that scrambles into place when its parent is hovered (via onEnter). */
export function useScramble(text: string) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  const run = () => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    cancelAnimationFrame(raf.current);
    let frame = 0;
    const total = 14;
    const tick = () => {
      el.textContent = [...text]
        .map((ch, i) => (ch === " " ? " " : i < (frame / total) * text.length ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
        .join("");
      if (frame++ < total) raf.current = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    tick();
  };

  return { ref, run };
}
