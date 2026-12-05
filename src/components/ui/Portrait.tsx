"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useParallax } from "@/components/motion/primitives";
import { PROFILE } from "@/lib/data";

/**
 * Client photo with clip-path reveal, parallax and grayscale→colour hover.
 * Falls back to a monogram until /public/assets/vijay.jpg exists.
 */
export function Portrait({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const imgWrap = useRef<HTMLDivElement>(null);
  useParallax(imgWrap, 10);

  useGSAP(() => {
    if (!root.current || prefersReducedMotion()) return;
    gsap.fromTo(root.current, { clipPath: "inset(100% 0 0 0)" }, {
      clipPath: "inset(0% 0 0 0)", duration: 1.6, ease: "expo.inOut",
      scrollTrigger: { trigger: root.current, start: "top 85%" },
    });
    gsap.from(imgWrap.current, { scale: 1.3, duration: 2, scrollTrigger: { trigger: root.current, start: "top 85%" } });
  }, { scope: root });

  return (
    <div className={clsx("portrait", loaded && !failed && "has-img", className)} ref={root} data-cursor="Hi!">
      <div ref={imgWrap} className="absolute inset-x-0 -inset-y-[8%]">
        {!failed && (
          <Image
            src={PROFILE.photo}
            alt={`Portrait of ${PROFILE.name}`}
            fill
            sizes="(max-width: 900px) 90vw, 40vw"
            className="portrait__img"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            priority
          />
        )}
      </div>
      <div className="portrait__fallback" aria-hidden="true"><span>V<em>s</em></span></div>
      <div className="portrait__frame" />
      <span className="portrait__badge">AI Engineer — BLR</span>
    </div>
  );
}
