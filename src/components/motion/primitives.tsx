"use client";

import { createElement, Fragment, useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { usePageTransition } from "@/components/shell/TransitionProvider";
import { useProximity } from "./proximity";

type Tag = ElementType;

/**
 * Builds a paused timeline on mount (so `from` states apply immediately)
 * and plays it once the preloader / page wipe reports ready.
 */
export function useIntro(scope: React.RefObject<HTMLElement | null>, build: (tl: gsap.core.Timeline, el: HTMLElement) => void) {
  const { ready } = usePageTransition();
  const tl = useRef<gsap.core.Timeline | null>(null);
  useGSAP(() => {
    if (!scope.current || prefersReducedMotion()) return;
    tl.current = gsap.timeline({ paused: true });
    build(tl.current, scope.current);
  }, { scope });
  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);
}

/* ---------- Masked line reveal ---------- */
export function Lines({
  as = "h2", lines, className = "", intro = false, delay = 0, prox = true,
}: { as?: Tag; lines: ReactNode[]; className?: string; intro?: boolean; delay?: number; prox?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useProximity(ref, { selector: prox ? ".line__inner" : "__none__" });

  useIntro(ref, (tl, el) => {
    if (!intro) return;
    tl.from(el.querySelectorAll(".line__inner"), { yPercent: 110, rotate: 3, stagger: 0.09, duration: 1.3 }, 0.1 + delay);
  });

  useGSAP(() => {
    if (intro || !ref.current || prefersReducedMotion()) return;
    gsap.from(ref.current.querySelectorAll(".line__inner"), {
      yPercent: 110, rotate: 2.5, stagger: 0.08, duration: 1.3,
      scrollTrigger: { trigger: ref.current, start: "top 85%" },
    });
  }, { scope: ref });

  return createElement(
    as,
    { ref, className },
    lines.map((l, i) => (
      <span className="line" key={i}>
        <span className="line__inner">{l}</span>
      </span>
    )),
  );
}

/* ---------- Fade-up reveal (scroll or intro) ---------- */
export function Reveal({
  as = "div", children, className = "", delay = 0, intro = false, y = 50, ...rest
}: { as?: Tag; children: ReactNode; className?: string; delay?: number; intro?: boolean; y?: number } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useIntro(ref, (tl, el) => {
    if (!intro) return;
    tl.from(el, { y: 24, opacity: 0, duration: 1 }, 0.45 + delay);
  });

  useGSAP(() => {
    if (intro || !ref.current || prefersReducedMotion()) return;
    gsap.from(ref.current, { y, opacity: 0, duration: 1.3, delay, scrollTrigger: { trigger: ref.current, start: "top 88%" } });
  }, { scope: ref });

  return createElement(as, { ref, className, ...rest }, children);
}

/* ---------- Staggered children ---------- */
export function Stagger({ as = "div", children, className = "", ...rest }: { as?: Tag; children: ReactNode; className?: string } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!ref.current || prefersReducedMotion()) return;
    gsap.from(ref.current.children, { y: 60, opacity: 0, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 85%" } });
  }, { scope: ref });
  return createElement(as, { ref, className, ...rest }, children);
}

/* ---------- Word-by-word scrub reveal ---------- */
export type Segment = { text: string; serif?: boolean };
export function ScrubText({ segments, className = "" }: { segments: Segment[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    if (!ref.current) return;
    const words = ref.current.querySelectorAll(".scrub-word");
    if (prefersReducedMotion()) { gsap.set(words, { opacity: 1 }); return; }
    gsap.to(words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true } });
  }, { scope: ref });

  return (
    <p ref={ref} className={className}>
      {segments.map((s, i) => {
        const words = s.text.split(/(\s+)/).map((w, j) =>
          /^\s+$/.test(w) || !w ? <Fragment key={j}>{w}</Fragment> : <span className="scrub-word" key={j}>{w}</span>,
        );
        return s.serif ? <span className="serif" key={i}>{words}</span> : <span key={i}>{words}</span>;
      })}
    </p>
  );
}

/* ---------- Animated number ---------- */
export function CountUp({ to, from = 0, decimals }: { to: number; from?: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const dec = decimals ?? (String(to).split(".")[1] || "").length;
  useGSAP(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const o = { v: from };
    el.textContent = from.toFixed(dec);
    gsap.to(o, {
      v: to, duration: 2.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
      onUpdate: () => { el.textContent = o.v.toFixed(dec); },
    });
  }, { scope: ref });
  return <span ref={ref}>{to.toFixed(dec)}</span>;
}

/* ---------- Scroll parallax (moves element inside its parent) ---------- */
export function useParallax(ref: React.RefObject<HTMLElement | null>, amount = 15) {
  useGSAP(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    gsap.fromTo(el, { yPercent: -amount / 2 }, {
      yPercent: amount / 2, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: ref });
}

/* ---------- Split into words/chars for intro animation ---------- */
export function SplitChars({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i, arr) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            {[...w].map((c, j) => <span className="c" key={j}>{c}</span>)}
          </span>
          {i < arr.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
