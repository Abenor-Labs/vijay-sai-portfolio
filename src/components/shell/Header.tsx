"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";
import { NAV } from "@/lib/data";
import { TLink } from "./TLink";
import { usePageTransition } from "./TransitionProvider";
import { Magnetic } from "@/components/motion/Magnetic";
import { useScramble } from "@/components/motion/Scramble";

function NavItem({ href, label, index, active }: { href: string; label: string; index: number; active: boolean }) {
  const { ref, run } = useScramble(label);
  return (
    <TLink href={href} aria-current={active ? "page" : undefined} onPointerEnter={run}>
      <sup>0{index + 1}</sup>
      <span ref={ref}>{label}</span>
    </TLink>
  );
}

export function Header() {
  const pathname = usePathname();
  const { ready } = usePageTransition();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLElement>(null);
  const introDone = useRef(false);

  // hide on scroll down, show on scroll up
  useLenis(({ scroll, direction }) => {
    if (open) return;
    setHidden(scroll > 160 && direction === 1);
  }, [open]);

  // fallback when Lenis is disabled (reduced motion)
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (!open) setHidden(y > 160 && y > last + 2);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  // one-time entrance
  useEffect(() => {
    if (!ready || introDone.current || !header.current) return;
    introDone.current = true;
    gsap.from(header.current.children, { yPercent: -120, opacity: 0, stagger: 0.08, duration: 1.1 });
  }, [ready]);

  useEffect(() => {
    if (!open || !mobile.current) return;
    gsap.fromTo(mobile.current.querySelectorAll("a"), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.9, delay: 0.2 });
  }, [open]);

  return (
    <>
      <header className={`header ${hidden ? "is-hidden" : ""}`} ref={header}>
        <Magnetic strength={0.3}>
          <TLink className="logo" href="/" aria-label="Vijay Sai — home">
            <span className="logo__mark">VS</span>
            <span>Vijay Sai</span>
          </TLink>
        </Magnetic>
        <nav className="nav" aria-label="Primary">
          {NAV.map((n, i) => (
            <NavItem key={n.href} href={n.href} label={n.label} index={i} active={pathname === n.href} />
          ))}
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <nav className={`mobile-nav ${open ? "is-open" : ""}`} id="mobile-nav" aria-label="Mobile" ref={mobile} inert={!open}>
        {NAV.map((n, i) => (
          <TLink key={n.href} href={n.href} onClick={() => setOpen(false)}>
            <sup>0{i + 1}</sup>
            {n.label}
          </TLink>
        ))}
      </nav>
    </>
  );
}
