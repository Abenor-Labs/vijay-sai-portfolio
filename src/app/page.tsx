import { ParticleHero } from "@/components/home/ParticleHero";
import { ImpactGrid } from "@/components/home/ImpactGrid";
import { WorkRows } from "@/components/home/WorkRows";
import { Marquee } from "@/components/ui/Marquee";
import { Portrait } from "@/components/ui/Portrait";
import { Button } from "@/components/ui/Button";
import { Cta, Eyebrow, SectionHead } from "@/components/ui/Blocks";
import { Reveal, ScrubText } from "@/components/motion/primitives";
import { AskTerminal } from "@/components/rag/AskTerminal";
import { MODULE_WORDS, PROFILE, STACK } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <ParticleHero />
      <Marquee items={STACK} />

      <section className="section">
        <div className="wrap split">
          <Portrait />
          <div>
            <Eyebrow>01 — The approach</Eyebrow>
            <ScrubText
              className="manifesto__text"
              segments={[
                { text: "Most AI products are one prompt away from failure. I re-engineer them into " },
                { text: "systems:", serif: true },
                { text: " dedicated logic, grounded retrieval, specialised agents. The output becomes something a business can trust." },
              ]}
            />
            <Reveal className="mt-10 flex flex-wrap gap-4">
              <Button href="/about" variant="solid">More about me</Button>
              <Button href={PROFILE.github} arrow="↗">GitHub</Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pt-0!">
        <div className="wrap">
          <SectionHead
            lines={["Impact, measured", <span className="serif" key="s">before → after.</span>]}
            aside={<Reveal as="p" className="lead">Numbers from re-engineering FoodConsulting.ai at SolutionBuggy, moving modules from single prompts to purpose-built logic.</Reveal>}
          />
          <ImpactGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap ask-section">
          <div>
            <Eyebrow>03 — Try it</Eyebrow>
            <SectionHead lines={["Don't read", "my resume.", <span className="serif" key="s">Query it.</span>]} />
            <Reveal as="p" className="lead">A real RAG pipeline over my resume. BM25 retrieves the relevant lines in your browser, then an LLM writes a grounded answer that cites its sources.</Reveal>
            <Reveal as="p" className="ask-section__note"><b>bm25</b> retrieval · <b>grounded llm</b> via openrouter · every claim cited</Reveal>
          </div>
          <Reveal><AskTerminal /></Reveal>
        </div>
      </section>

      <Marquee items={MODULE_WORDS} acid direction="right" speed={0.8} />

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow="02 — Selected work"
            lines={["Things I've", <span className="serif" key="s">shipped.</span>]}
            aside={<Button href="/work">All work</Button>}
          />
          <WorkRows />
        </div>
      </section>

      <Cta lines={<>Let&apos;s build something<br />that <span className="serif">reasons.</span></>} />
    </>
  );
}
