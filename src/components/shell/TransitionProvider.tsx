"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { PAGE_NAMES } from "@/lib/data";

type TransitionCtx = {
  /** true once the preloader / page wipe has finished and intros may play */
  ready: boolean;
  navigate: (href: string) => void;
  markPreloaded: () => void;
};

const Ctx = createContext<TransitionCtx>({ ready: true, navigate: () => {}, markPreloaded: () => {} });
export const usePageTransition = () => useContext(Ctx);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [ready, setReady] = useState(false);
  const pending = useRef(false);
  const busy = useRef(false);
  const overlay = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  const panels = () => (overlay.current ? Array.from(overlay.current.querySelectorAll(".transition__panel")) : []);

  // initial state of the overlay
  useEffect(() => {
    gsap.set(panels(), { yPercent: 100, y: 0 });
  }, []);

  // readiness → lets the page become visible
  useEffect(() => {
    document.documentElement.classList.toggle("is-ready", ready);
  }, [ready]);

  const markPreloaded = useCallback(() => setReady(true), []);

  const scrollToHash = useCallback(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) lenis ? lenis.scrollTo(el as HTMLElement, { offset: -100 }) : el.scrollIntoView();
  }, [lenis]);

  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      const [path] = href.split("#");
      const target = path || "/";
      if (target === pathname) {
        if (href.includes("#")) {
          window.history.replaceState(null, "", href);
          scrollToHash();
        } else lenis ? lenis.scrollTo(0) : window.scrollTo(0, 0);
        return;
      }
      busy.current = true;
      pending.current = true;
      if (label.current) label.current.textContent = PAGE_NAMES[target] ?? "Loading";
      lenis?.stop();
      gsap.set(label.current, { yPercent: 110 });
      gsap
        .timeline({
          onComplete: () => {
            setReady(false);
            router.push(href, { scroll: false });
          },
        })
        .to(panels(), { yPercent: 0, duration: 0.8, ease: "expo.inOut", stagger: 0.08 })
        .to(label.current, { yPercent: 0, duration: 0.5, ease: "expo.out" }, "-=0.35");
    },
    [pathname, lenis, router, scrollToHash],
  );

  // new route mounted → reveal it
  useEffect(() => {
    if (!pending.current) return;
    pending.current = false;
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    lenis?.start();
    requestAnimationFrame(() => ScrollTrigger.refresh());
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          gsap.set(panels(), { yPercent: 100 });
          scrollToHash();
        },
      })
      .to(label.current, { yPercent: -110, duration: 0.5, ease: "expo.in" }, 0.15)
      .to(panels().slice().reverse(), { yPercent: -100, duration: 0.9, ease: "expo.inOut", stagger: 0.08 }, 0.3)
      .add(() => setReady(true), 0.75);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Ctx.Provider value={{ ready, navigate, markPreloaded }}>
      {children}
      <div className="transition" aria-hidden="true" ref={overlay}>
        <div className="transition__panel transition__panel--acid" />
        <div className="transition__panel transition__panel--ink">
          <div className="transition__label">
            <span ref={label}>Loading</span>
          </div>
        </div>
      </div>
    </Ctx.Provider>
  );
}
