"use client";

import { useRef } from "react";
import clsx from "clsx";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = { items: string[]; acid?: boolean; direction?: "left" | "right"; speed?: number };

/** Infinite ticker that speeds up with scroll velocity. */
export function Marquee({ items, acid = false, direction = "left", speed = 0.6 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const group = track.current?.firstElementChild as HTMLElement | null;
    if (!group || !track.current || prefersReducedMotion()) return;
    const dir = direction === "right" ? 1 : -1;
    let w = group.offsetWidth;
    let x = dir > 0 ? -w : 0;
    let boost = 1;
    const onResize = () => (w = group.offsetWidth);
    window.addEventListener("resize", onResize);

    const tick = () => {
      x += speed * boost * dir;
      if (dir < 0 && x <= -w) x += w;
      if (dir > 0 && x >= 0) x -= w;
      track.current!.style.transform = `translate3d(${x}px,0,0)`;
      boost += (1 - boost) * 0.06;
    };
    gsap.ticker.add(tick);
    ScrollTrigger.create({
      trigger: root.current, start: "top bottom", end: "bottom top",
      onUpdate: (s) => { boost = 1 + Math.min(Math.abs(s.getVelocity()) / 250, 8); },
    });
    return () => { gsap.ticker.remove(tick); window.removeEventListener("resize", onResize); };
  }, { scope: root });

  const group = (k: number) => (
    <div className="marquee__group" key={k}>
      {items.map((it) => (
        <span key={it} className="contents">
          <span className="marquee__item">{it}</span>
          <span className="marquee__star">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={clsx("marquee", acid && "marquee--acid")} ref={root} aria-hidden="true">
      <div className="marquee__track" ref={track}>{[0, 1, 2].map(group)}</div>
    </div>
  );
}
