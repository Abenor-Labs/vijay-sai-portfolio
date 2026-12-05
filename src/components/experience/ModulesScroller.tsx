"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { MODULES } from "@/lib/data";
import { Lines } from "@/components/motion/primitives";

/** Pinned section that scrolls the six modules horizontally (desktop); stacks on mobile. */
export function ModulesScroller() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 821px)", () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: root.current, start: "top top", end: () => `+=${dist()}`,
          pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: (s) => gsap.set(bar.current, { scaleX: s.progress }),
        },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="hscroll" ref={root} aria-label="FoodConsulting.ai modules">
      <div className="hscroll__head">
        <Lines className="h-lg" lines={["Six modules.", <span className="serif" key="s">Zero single prompts.</span>]} />
        <span className="mono mute">Scroll →</span>
      </div>
      <div className="hscroll__track" ref={track}>
        {MODULES.map((m, i) => (
          <article className="module" key={m.title} data-cursor={`0${i + 1}`} onPointerMove={glow}>
            <div>
              <div className="module__top"><span>Module 0{i + 1}</span><span>{m.tag}</span></div>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
            </div>
            <div className="module__metric"><b>{m.metric}</b><span>{m.metricNote}</span></div>
          </article>
        ))}
      </div>
      <div className="hscroll__progress"><i ref={bar} /></div>
    </section>
  );
}
