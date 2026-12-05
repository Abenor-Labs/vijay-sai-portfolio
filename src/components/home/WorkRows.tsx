import { FEATURED } from "@/lib/data";
import { TLink } from "@/components/shell/TLink";
import { Stagger } from "@/components/motion/primitives";

/** Full-width project rows with acid fill-on-hover. */
export function WorkRows() {
  return (
    <Stagger className="rows">
      {FEATURED.map((p, i) => (
        <TLink key={p.title} className="row-link" href={p.href} data-cursor={p.cursor}>
          <span className="row-link__num">{String(i + 1).padStart(2, "0")}</span>
          <span className="row-link__title">{p.title}</span>
          <span className="row-link__tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</span>
        </TLink>
      ))}
    </Stagger>
  );
}
