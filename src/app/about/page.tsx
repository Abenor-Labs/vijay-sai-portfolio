import { Fragment } from "react";
import type { Metadata } from "next";
import { Portrait } from "@/components/ui/Portrait";
import { Marquee } from "@/components/ui/Marquee";
import { Cta, Eyebrow, PageHero, SectionHead } from "@/components/ui/Blocks";
import { EducationCard, Principles, SkillMatrix } from "@/components/about/AboutBlocks";
import { Lines, Reveal, Stagger } from "@/components/motion/primitives";
import { PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "AI Engineer specialising in Generative AI, LLM applications, RAG and backend development. Skills, principles and education.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="02"
        eyebrow="About"
        lines={["Engineer of", <Fragment key="f1"><span className="serif">reliable</span> AI.</Fragment>]}
        lead="I combine LLM capabilities with structured data, retrieval systems and deterministic business logic, so AI products do what they promise."
      />

      <section className="section pt-8!">
        <div className="wrap about-grid">
          <Portrait />
          <div className="about-copy">
            <Lines className="h-md" lines={["Hi, I'm Vijay. I turn prompt-shaped", <Fragment key="f1">prototypes into <span className="serif">production systems.</span></Fragment>]} />
            <Reveal as="p">I&apos;m an <strong>AI Engineer based in Bengaluru</strong> working across Generative AI, LLM applications, Retrieval-Augmented Generation and backend development. My work lives where language models meet real business constraints.</Reveal>
            <Reveal as="p">At <strong>SolutionBuggy</strong> I helped re-engineer <strong>FoodConsulting.ai</strong>, a multi-module food-tech SaaS, from an LLM-call-backed product into a system where every module runs on dedicated, research-backed logic. That covers ideation, formulation, process development, FSSAI compliance, market research and trend intelligence.</Reveal>
            <Reveal as="p">I work with <strong>Python, FastAPI, LangChain and PostgreSQL/pgvector</strong>, and I like owning features end to end: from the retrieval layer to the demo in front of leadership.</Reveal>
            <Stagger as="dl" className="facts">
              <div className="fact"><dt>Based in</dt><dd>{PROFILE.location}</dd></div>
              <div className="fact"><dt>Focus</dt><dd>GenAI · RAG · Agents</dd></div>
              <div className="fact"><dt>Degree</dt><dd>B.Tech CSE — DS &amp; ML</dd></div>
              <div className="fact"><dt>Reach me</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
            </Stagger>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How I build" lines={["Three rules I", <span className="serif" key="s">don&apos;t break.</span>]} />
          <Principles />
        </div>
      </section>

      <Marquee items={["Python", "LangChain", "pgvector", "FastAPI", "Gemini", "OpenRouter", "Firecrawl", "MLflow"]} speed={0.5} />

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="Toolkit"
            lines={[<Fragment key="f1">The <span className="serif">stack.</span></Fragment>]}
            aside={<Reveal as="p" className="lead">What I reach for when building LLM products, data pipelines and ML systems.</Reveal>}
          />
          <SkillMatrix />
        </div>
      </section>

      <section className="section pt-0!">
        <div className="wrap">
          <Eyebrow>Education</Eyebrow>
          <EducationCard />
        </div>
      </section>

      <Cta lines={<>Curious how I&apos;d<br />approach <span className="serif">your problem?</span></>} />
    </>
  );
}
