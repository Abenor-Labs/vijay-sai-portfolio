import { Fragment } from "react";
import type { Metadata } from "next";
import { Cta, PageHero } from "@/components/ui/Blocks";
import { RoleBlock } from "@/components/experience/RoleBlock";
import { ModulesScroller } from "@/components/experience/ModulesScroller";
import { AgentSim } from "@/components/experience/AgentSim";
import { SectionHead } from "@/components/ui/Blocks";
import { EDUCATION, ROLES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description: "AI Developer at SolutionBuggy building multi-agent RAG systems for FoodConsulting.ai; Data Analyst Intern at UpGrad.",
};

export default function ExperiencePage() {
  const [solutionBuggy, upgrad] = ROLES;
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Experience"
        lines={["Where the", <Fragment key="f1"><span className="serif">work</span> happened.</Fragment>]}
        lead="From predictive models for ad optimisation to re-architecting a GenAI SaaS platform, module by module."
      />

      <section className="section pt-8!">
        <div className="wrap"><RoleBlock role={solutionBuggy} /></div>
      </section>

      <section className="section pt-0!">
        <div className="wrap">
          <SectionHead
            eyebrow="Live · Process Flow"
            lines={["Watch six agents", <Fragment key="s2">beat <span className="serif">one prompt.</span></Fragment>]}
          />
          <AgentSim />
        </div>
      </section>

      <ModulesScroller />

      <section className="section">
        <div className="wrap">
          <RoleBlock role={upgrad} />
          <RoleBlock
            role={{
              when: EDUCATION.years,
              title: "B.Tech, CSE",
              org: EDUCATION.school,
              bullets: [
                { text: `Specialisation in ${EDUCATION.spec}.` },
                { text: `Graduated with a CGPA of ${EDUCATION.cgpa} / 10.` },
              ],
            }}
          />
        </div>
      </section>

      <Cta lines={<>Need someone to<br />own the <span className="serif">AI layer?</span></>} />
    </>
  );
}
