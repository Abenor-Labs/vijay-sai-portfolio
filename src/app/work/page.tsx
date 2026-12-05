import { Fragment } from "react";
import type { Metadata } from "next";
import { Cta, PageHero, SectionHead } from "@/components/ui/Blocks";
import { Button } from "@/components/ui/Button";
import { CaseStudy } from "@/components/work/CaseStudy";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { PROFILE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Case study of FoodConsulting.ai plus RAG, multi-agent and machine-learning projects by Nuni V Vijay Sai.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Work"
        lines={["Systems, not", <span className="serif" key="s">single prompts.</span>]}
        lead="A flagship case study and a library of RAG, agent and ML builds. Most of the code lives on GitHub."
      />

      <section className="section pt-4!">
        <div className="wrap"><CaseStudy /></div>
      </section>

      <section className="section pt-8!">
        <div className="wrap">
          <SectionHead
            lines={[<Fragment key="f1">More <span className="serif">builds.</span></Fragment>]}
            aside={<Button href={PROFILE.github} arrow="↗">Full GitHub</Button>}
          />
          <ProjectGrid />
        </div>
      </section>

      <Cta lines={<>Let&apos;s build something<br />that <span className="serif">reasons.</span></>} />
    </>
  );
}
