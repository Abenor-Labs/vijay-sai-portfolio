"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { usePageTransition } from "./TransitionProvider";

const LOG = [
  ["loading embeddings ............", "ok"],
  ["indexing pgvector ..............", "ok"],
  ["spawning agents [6/6] ..........", "ok"],
  ["grounding context ..............", "ok"],
  ["Nuni V Vijay Sai — AI Engineer .", "ready"],
];

/** Boot screen shown once per browser session. */
export function Preloader() {
  const { markPreloaded } = usePageTransition();
  const [show, setShow] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("vs-loaded"); } catch {}
    if (seen || prefersReducedMotion()) {
      setShow(false);
      markPreloaded();
      return;
    }
    try { sessionStorage.setItem("vs-loaded", "1"); } catch {}

    const el = root.current!;
    const logs = el.querySelectorAll("p");
    const o = { v: 0 };
    gsap.set(logs, { opacity: 0, y: 8 });
    const tl = gsap.timeline();
    tl.to(logs, { opacity: 1, y: 0, duration: 0.4, stagger: 0.28, ease: "power2.out" }, 0)
      .to(o, {
        v: 100, duration: 2.1, ease: "power3.inOut",
        onUpdate: () => {
          const v = Math.round(o.v);
          if (count.current) count.current.textContent = String(v).padStart(3, "0");
          if (bar.current) bar.current.style.width = `${v}%`;
        },
      }, 0)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "+=0.15")
      .add(() => markPreloaded(), "-=0.55")
      .add(() => setShow(false));
    return () => { tl.kill(); };
  }, [markPreloaded]);

  if (!show) return null;
  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader__log">
        {LOG.map(([t, s]) => (
          <p key={t}>&gt; {t} <span className="ok">{s}</span></p>
        ))}
      </div>
      <div className="preloader__bottom">
        <span className="mono mute">Bengaluru, IN</span>
        <div className="preloader__count"><span ref={count}>000</span></div>
      </div>
      <div className="preloader__bar" ref={bar} />
    </div>
  );
}
