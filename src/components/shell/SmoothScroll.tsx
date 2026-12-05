"use client";

import { useEffect, useRef } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/** Writes a smoothed, clamped scroll velocity to --skew on <html> for velocity-based distortion. */
function VelocitySkew() {
  const target = useRef(0);
  useLenis(({ velocity }) => { target.current = Math.max(-3.5, Math.min(3.5, velocity * 0.12)); });
  useEffect(() => {
    let cur = 0, last = "";
    const root = document.documentElement;
    const tick = () => {
      cur += (target.current - cur) * 0.12;
      target.current *= 0.9;
      const v = Math.abs(cur) < 0.005 ? "0" : cur.toFixed(2);
      if (v !== last) { root.style.setProperty("--skew", v); last = v; }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);
  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) lenisRef.current?.lenis?.destroy();
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.09 }} ref={lenisRef}>
      <ScrollTriggerSync />
      <VelocitySkew />
      {children}
    </ReactLenis>
  );
}
