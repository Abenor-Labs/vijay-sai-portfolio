import { IMPACT } from "@/lib/data";
import { CountUp, Stagger } from "@/components/motion/primitives";

/** Before → after metrics with counting numbers. */
export function ImpactGrid() {
  return (
    <Stagger className="impact">
      {IMPACT.map((s) => (
        <div className="stat" key={s.label}>
          <span className="stat__label">{s.label}</span>
          <div className="stat__value">
            {s.from && <span className="from">{s.from}</span>}
            <span>
              {s.prefix}
              <CountUp to={s.value} from={s.start ?? 0} />
              <span className="unit">{s.unit}</span>
            </span>
          </div>
          <p>{s.note}</p>
        </div>
      ))}
    </Stagger>
  );
}
