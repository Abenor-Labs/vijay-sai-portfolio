"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { usePageTransition } from "@/components/shell/TransitionProvider";

const ParticleScene = dynamic(() => import("./particles/ParticleScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Full-screen WebGL hero. ~11k particles assemble into the name,
 * scatter from the pointer, and morph into a spinning "embedding galaxy" on scroll.
 */
export function ParticleHero() {
  const root = useRef<HTMLElement>(null);
  const assemble = useRef({ current: 0 }).current;
  const morph = useRef({ current: 0 }).current;
  const [gl, setGl] = useState<boolean | null>(null);
  const [active, setActive] = useState(true);
  const [stats, setStats] = useState({ count: 0, hover: false, x: 0, y: 0 });
  const { ready } = usePageTransition();

  useEffect(() => setGl(hasWebGL()), []);

  // pause rendering when off screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // intro: particles fly in once the preloader / page wipe is done
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) { assemble.current = 1; return; }
    const t = gsap.to(assemble, { current: 1, duration: 3.2, ease: "power3.out", delay: 0.1 });
    return () => { t.kill(); };
  }, [ready, assemble]);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    if (!prefersReducedMotion()) {
      gsap.from(q(".hero3d__fade"), { opacity: 0, y: 20, stagger: 0.12, duration: 1.2, delay: 1.2, ease: "expo.out" });
    }
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    tl.to(morph, { current: 1, ease: "none", duration: 1 }, 0)
      .to(q(".hero3d__intro"), { opacity: 0, y: -40, ease: "none", duration: 0.3 }, 0)
      .fromTo(q(".hero3d__caption .line__inner"), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, ease: "power2.out", duration: 0.3 }, 0.45)
      .to(q(".hero3d__caption"), { opacity: 0, duration: 0.15 }, 0.92);
  }, { scope: root });

  return (
    <section className="hero3d" ref={root}>
      <div className="hero3d__sticky">
        {gl && <ParticleScene assemble={assemble} morph={morph} active={active} onStats={setStats} />}
        <div className="hero3d__vignette" aria-hidden="true" />

        <h1 className={gl === false ? "hero3d__fallback" : "sr-only"}>Vijay Sai.</h1>

        <div className="hero3d__intro">
          <div className="hero3d__top">
            <span className="hero__tag hero3d__fade"><span className="pulse" />Nuni V Vijay Sai · AI Engineer · Bengaluru</span>
            <div className="hero3d__hud hero3d__fade" aria-hidden="true">
              <div>embedding_space · <b>live</b></div>
              <div>points <b>{stats.count.toLocaleString()}</b></div>
              <div>query <b>[{stats.x.toFixed(3)}, {stats.y.toFixed(3)}]</b></div>
              <div>status <b>{stats.hover ? "retrieving…" : "idle"}</b></div>
            </div>
          </div>
          <div className="hero3d__bottom">
            <p className="hero3d__fade">
              I build LLM systems that run on <span className="serif">logic, not luck</span>: multi-agent pipelines,
              grounded retrieval and deterministic business rules.
            </p>
            <div className="scroll-cue hero3d__fade"><span className="mono">Scroll to embed</span><span className="scroll-cue__line" /></div>
          </div>
        </div>

        <div className="hero3d__caption" aria-hidden="true">
          <span className="line"><span className="line__inner">Every point, a chunk.</span></span>
          <span className="line"><span className="line__inner">Every question, a <span className="serif">retrieval.</span></span></span>
        </div>
      </div>
    </section>
  );
}
