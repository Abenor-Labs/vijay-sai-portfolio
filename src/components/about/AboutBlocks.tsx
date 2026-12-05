import { EDUCATION, PRINCIPLES, SKILLS } from "@/lib/data";
import { CountUp, Reveal, Stagger } from "@/components/motion/primitives";

export function Principles() {
  return (
    <Stagger className="principles">
      {PRINCIPLES.map((p, i) => (
        <article className="principle" key={p.title}>
          <span className="principle__glyph" aria-hidden="true">0{i + 1}</span>
          <span className="principle__n">/ 0{i + 1}</span>
          <div>
            <h3>{p.title} <span className="serif">{p.accent}</span></h3>
            <p>{p.body}</p>
          </div>
        </article>
      ))}
    </Stagger>
  );
}

export function SkillMatrix() {
  return (
    <Stagger className="skills">
      {SKILLS.map((s, i) => (
        <div className="skill-row" key={s.group}>
          <h3><small>{String(i + 1).padStart(2, "0")}</small>{s.group}</h3>
          <div className="chips">{s.items.map((it) => <span className="chip" key={it}>{it}</span>)}</div>
        </div>
      ))}
    </Stagger>
  );
}

export function EducationCard() {
  return (
    <Reveal className="edu">
      <span className="edu__yr">{EDUCATION.years}</span>
      <div>
        <h3>{EDUCATION.school}</h3>
        <p>{EDUCATION.degree} — <span className="serif">{EDUCATION.spec}</span></p>
      </div>
      <div className="edu__gpa"><b><CountUp to={EDUCATION.cgpa} /></b><span>CGPA / 10</span></div>
    </Reveal>
  );
}
