import type { Role } from "@/lib/data";
import { Stagger } from "@/components/motion/primitives";

export function RoleBlock({ role }: { role: Role }) {
  return (
    <article className="role">
      <div className="role__side">
        <span className="role__when">{role.when}</span>
        <h2 className="role__title">{role.title}</h2>
        <p className="role__org">{role.org}</p>
        {role.summary && <p className="role__sum">{role.summary}</p>}
      </div>
      <Stagger as="ul" className="bullets">
        {role.bullets.map((b, i) => (
          <li key={i}>{b.lead && <strong>{b.lead} </strong>}{b.text}</li>
        ))}
      </Stagger>
    </article>
  );
}
