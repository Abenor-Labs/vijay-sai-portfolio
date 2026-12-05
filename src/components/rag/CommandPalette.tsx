"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { AskTerminal } from "./AskTerminal";

/** ⌘K / Ctrl+K overlay with the resume terminal. Also opened by the floating "Ask" button. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [fab, setFab] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-ask", onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-ask", onOpen); };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // reveal the floating button once the visitor starts scrolling,
  // but hide it while the inline terminal is on screen (it would cover its input)
  const [termVisible, setTermVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setFab(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const inline = document.querySelector(".ask-section .term");
    const io = inline ? new IntersectionObserver(([e]) => setTermVisible(e.isIntersecting)) : null;
    if (inline && io) io.observe(inline);
    else setTermVisible(false);
    return () => { window.removeEventListener("scroll", onScroll); io?.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    if (open) {
      lenis?.stop();
      if (panel.current) gsap.fromTo(panel.current, { y: 40, opacity: 0, scale: 0.96, rotateX: 12 }, { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 0.8 });
    } else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <button className={`ask-fab ${fab && !termVisible ? "is-visible" : ""}`} onClick={() => setOpen(true)} data-cursor="Ask" tabIndex={fab && !termVisible ? 0 : -1}>
        <span className="pulse" /> Ask my resume <kbd>Ctrl K</kbd>
      </button>
      {open && (
        <div className="palette" role="dialog" aria-modal="true" aria-label="Ask my resume" onClick={() => setOpen(false)}>
          <div className="palette__panel" ref={panel} onClick={(e) => e.stopPropagation()}>
            <AskTerminal autoFocus compact onNavigate={() => setOpen(false)} />
            <p className="palette__hint mono">esc to close · ctrl/⌘ + K to toggle</p>
          </div>
        </div>
      )}
    </>
  );
}
