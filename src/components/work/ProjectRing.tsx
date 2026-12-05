"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import type { Project } from "@/lib/data";

/** Cards on a 3D cylinder. Drag/throw to spin (with inertia); scrolling adds spin. */
export function ProjectRing({ items }: { items: { p: Project; i: number }[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const state = useRef({ angle: 0, vel: 0, dragging: false, lastX: 0, moved: 0 });
  const [dims, setDims] = useState({ w: 320, r: 520 });
  const n = items.length;
  const step = 360 / Math.max(n, 1);

  // radius from card width + count
  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth < 640 ? 230 : 320;
      const r = Math.max(window.innerWidth < 640 ? 260 : 420, (w / 2 + 30) / Math.tan(Math.PI / Math.max(n, 3)));
      setDims({ w, r });
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [n]);

  useLenis(({ velocity }) => {
    if (!state.current.dragging) state.current.vel += velocity * 0.006;
  });

  useEffect(() => {
    const s = state.current;
    const reduce = prefersReducedMotion();
    const tick = () => {
      if (!s.dragging) {
        const auto = reduce ? 0 : 0.06;
        s.vel += (auto - s.vel) * 0.03;
        s.angle += s.vel;
      }
      if (spin.current) spin.current.style.transform = `translateZ(${-dims.r}px) rotateX(-11deg) rotateY(${s.angle}deg)`;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const a = ((i * step + s.angle) * Math.PI) / 180;
        const facing = Math.cos(a); // 1 = front
        c.style.setProperty("--face", facing.toFixed(3));
        c.style.pointerEvents = facing > 0.55 ? "auto" : "none";
      });
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [dims.r, step]);

  const down = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true; s.lastX = e.clientX; s.moved = 0; s.vel = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.moved += Math.abs(dx);
    s.angle += dx * 0.22;
    s.vel = dx * 0.22;
  };
  const up = () => { state.current.dragging = false; };

  return (
    <div
      className="orbit"
      ref={stage}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      data-cursor="Drag"
      style={{ "--card-w": `${dims.w}px` } as React.CSSProperties}
    >
      <div className="orbit__floor" aria-hidden="true" />
      <div className="orbit__spin" ref={spin}>
        {items.map(({ p, i }, k) => (
          <a
            key={p.title}
            ref={(el) => { cards.current[k] = el; }}
            className="card orbit__card"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            onClick={(e) => { if (state.current.moved > 6) e.preventDefault(); }}
            style={{ transform: `rotateY(${k * step}deg) translateZ(${dims.r}px)` }}
          >
            <div>
              <div className="card__top">
                <span>{String(i + 1).padStart(2, "0")} · {p.label}</span>
                <span className="card__arrow" aria-hidden="true">↗</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
            <div className="card__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </a>
        ))}
      </div>
      <p className="orbit__hint mono">← drag · throw · scroll →</p>
    </div>
  );
}
