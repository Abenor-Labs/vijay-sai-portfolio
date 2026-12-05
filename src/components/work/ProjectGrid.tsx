"use client";

import { useMemo, useRef, useState } from "react";
import { FILTERS, PROJECTS, type Category, type Project } from "@/lib/data";
import { gsap, ScrollTrigger, useGSAP, hasFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { ProjectRing } from "./ProjectRing";

function TiltCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    c.style.setProperty("--gx", `${px * 100}%`);
    c.style.setProperty("--gy", `${py * 100}%`);
    if (hasFinePointer() && !prefersReducedMotion()) {
      c.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg)`;
    }
  };

  return (
    <a
      ref={ref}
      className="card"
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="GitHub"
      onPointerMove={move}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "perspective(900px)")}
    >
      <span className="card__glare" aria-hidden="true" />
      <div>
        <div className="card__top">
          <span>{String(index + 1).padStart(2, "0")} · {p.label}</span>
          <span className="card__arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.body}</p>
      </div>
      <div className="card__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
    </a>
  );
}

/** Filterable, animated grid of GitHub projects. */
export function ProjectGrid() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [view, setView] = useState<"ring" | "grid">("ring");
  const grid = useRef<HTMLDivElement>(null);
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.key, f.key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === f.key).length])),
    [],
  );
  const shown = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === "all" || p.cat === filter);

  // first reveal on scroll
  useGSAP(() => {
    if (!grid.current || prefersReducedMotion()) return;
    gsap.from(grid.current.children, { y: 60, opacity: 0, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: grid.current, start: "top 85%" } });
  }, { scope: grid });

  // re-animate on filter change (skip the initial mount)
  const prevFilter = useRef(filter);
  useGSAP(() => {
    if (prevFilter.current === filter) return;
    prevFilter.current = filter;
    if (!grid.current || prefersReducedMotion()) return;
    gsap.fromTo(grid.current.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.8 });
    ScrollTrigger.refresh();
  }, { dependencies: [filter, view], scope: grid, revertOnUpdate: false });

  return (
    <>
      <div className="explorer__bar">
      <div className="filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`filter ${filter === f.key ? "is-active" : ""}`}
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}<sup>{String(counts[f.key]).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>
      <div className="view-toggle" role="group" aria-label="Layout">
        {(["ring", "grid"] as const).map((v) => (
          <button key={v} className={view === v ? "is-active" : ""} aria-pressed={view === v} onClick={() => setView(v)}>{v === "ring" ? "◎ Ring" : "▦ Grid"}</button>
        ))}
      </div>
      </div>
      {view === "ring" ? (
        <ProjectRing items={shown} />
      ) : (
        <div className="grid" ref={grid}>
          {shown.map(({ p, i }) => <TiltCard key={p.title} p={p} index={i} />)}
        </div>
      )}
    </>
  );
}
