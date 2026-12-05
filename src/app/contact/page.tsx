import { Fragment } from "react";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Blocks";
import { Marquee } from "@/components/ui/Marquee";
import { Clock } from "@/components/ui/Clock";
import { ContactForm, CopyEmail } from "@/components/contact/ContactBlocks";
import { Lines, Reveal, Stagger } from "@/components/motion/primitives";
import { TLink } from "@/components/shell/TLink";
import { PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Nuni V Vijay Sai, AI Engineer in Bengaluru, about GenAI, RAG and multi-agent LLM systems.",
};

const CHANNELS = [
  { label: "LinkedIn", sub: "/in/nuni-v-vijay-sai ↗", href: PROFILE.linkedin, cursor: "Connect" },
  { label: "GitHub", sub: "vijay286-sket ↗", href: PROFILE.github, cursor: "Code" },
  { label: "Phone", sub: PROFILE.phone, href: `tel:${PROFILE.phoneRaw}`, cursor: "Call" },
  { label: "Email", sub: "Replies within a day", href: `mailto:${PROFILE.email}`, cursor: "Write" },
];

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <span className="page-hero__index" aria-hidden="true">05</span>
        <div className="wrap">
          <Reveal intro delay={-0.1}><Eyebrow>Contact</Eyebrow></Reveal>
          <Lines as="h1" className="h-xl" intro lines={["Got a model that", <Fragment key="f1">needs to <span className="serif">behave?</span></Fragment>]} />
          <Reveal intro className="mt-12">
            <a className="mail" href={`mailto:${PROFILE.email}`} data-cursor="Write">
              {PROFILE.email}<span className="mail__under" />
            </a>
          </Reveal>
          <Reveal intro delay={0.1} className="copy-btn"><CopyEmail /></Reveal>
        </div>
      </section>

      <section className="section pt-0!">
        <div className="wrap contact-grid">
          <div>
            <Eyebrow>Channels</Eyebrow>
            <Stagger as="ul" className="channels">
              {CHANNELS.map((c) => (
                <li key={c.label}>
                  <TLink href={c.href} data-cursor={c.cursor}>{c.label} <small>{c.sub}</small></TLink>
                </li>
              ))}
            </Stagger>
            <p className="mono mute mt-8">Bengaluru · <Clock /></p>
          </div>
          <div>
            <Eyebrow>Or drop a note</Eyebrow>
            <Reveal><ContactForm /></Reveal>
          </div>
        </div>
      </section>

      <Marquee items={["Open to conversations", "GenAI", "RAG", "Agents", "LLM Apps", "Bengaluru"]} acid speed={0.8} />
      <div className="h-24" />
    </>
  );
}
