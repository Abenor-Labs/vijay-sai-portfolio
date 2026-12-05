import { CASE_TAGS, MODULES } from "@/lib/data";
import { Reveal } from "@/components/motion/primitives";
import { PipelineDiagram } from "./PipelineDiagram";

export function CaseStudy() {
  return (
    <Reveal as="article" className="case">
      <div className="case__head">
        <div>
          <p className="case__kicker">Case study · SolutionBuggy · 2025–26</p>
          <h2 className="case__title">FoodConsulting<span className="serif">.ai</span></h2>
        </div>
        <div>
          <p className="case__desc">
            An AI-powered food product development and market intelligence platform. I helped evolve it from an
            LLM-call-backed product into a reliable system where each module has its own research-backed logic,
            covering ideation, formulation, process development, compliance, market research and trend intelligence.
          </p>
          <div className="case__tags">{CASE_TAGS.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
      <div className="case__diagram">
        <p className="mono mute mb-4">fig. 01 · simplified pipeline, illustrative</p>
        <PipelineDiagram />
      </div>
      <div className="case__mods">
        {MODULES.map((m) => (
          <div className="case__mod" key={m.title} id={m.id || undefined}>
            <h4>{m.title} <b>{m.metric}</b></h4>
            <p>{m.body}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
