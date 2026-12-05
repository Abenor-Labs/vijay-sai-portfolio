import { NAV, PROFILE } from "@/lib/data";
import { TLink } from "./TLink";
import { Clock } from "@/components/ui/Clock";

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <p className="footer__big">
          Logic over luck.
          <br />
          <span className="serif">Let&apos;s build.</span>
        </p>
      </div>
      <div>
        <h4>Pages</h4>
        <ul>
          {NAV.map((n) => (
            <li key={n.href}><TLink href={n.href}>{n.label}</TLink></li>
          ))}
        </ul>
      </div>
      <div>
        <h4>Elsewhere</h4>
        <ul>
          <li><TLink href={PROFILE.linkedin}>LinkedIn ↗</TLink></li>
          <li><TLink href={PROFILE.github}>GitHub ↗</TLink></li>
          <li><TLink href={`mailto:${PROFILE.email}`}>Email</TLink></li>
        </ul>
      </div>
      <div>
        <h4>Local time</h4>
        <p><Clock /></p>
        <p className="mute">{PROFILE.location}</p>
      </div>
      <div className="footer__base">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <span>AI Engineer · GenAI · RAG · Agents</span>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
