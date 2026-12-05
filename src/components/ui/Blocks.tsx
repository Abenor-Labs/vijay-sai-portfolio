import type { ReactNode } from "react";
import { Lines, Reveal } from "@/components/motion/primitives";
import { TLink } from "@/components/shell/TLink";
import { Magnetic } from "@/components/motion/Magnetic";
import { CtaTitle } from "./CtaTitle";

export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return <p className="eyebrow" style={center ? { justifyContent: "center" } : undefined}>{children}</p>;
}

/** Large heading for inner pages with an outlined page index behind it. */
export function PageHero({ index, eyebrow, lines, lead }: { index: string; eyebrow: string; lines: ReactNode[]; lead: string }) {
  return (
    <section className="page-hero">
      <span className="page-hero__index" aria-hidden="true">{index}</span>
      <div className="wrap">
        <Reveal intro delay={-0.1}><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Lines as="h1" className="h-xl" lines={lines} intro />
        <Reveal intro as="p" className="lead">{lead}</Reveal>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, lines, aside }: { eyebrow?: string; lines: ReactNode[]; aside?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Lines className="h-lg" lines={lines} />
      </div>
      {aside}
    </div>
  );
}

/** Closing call-to-action with spinning text ring. */
export function Cta({ lines }: { lines: ReactNode }) {
  return (
    <section className="section cta">
      <Eyebrow center>Next step</Eyebrow>
      <CtaTitle>{lines}</CtaTitle>
      <Magnetic strength={0.4} className="mt-12">
        <TLink className="cta__btn" href="/contact" data-cursor="Say hi">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs><path id="circ" d="M50,50 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
            <text><textPath href="#circ" textLength="262" lengthAdjust="spacing">get in touch · get in touch · </textPath></text>
          </svg>
          Contact →
        </TLink>
      </Magnetic>
    </section>
  );
}
