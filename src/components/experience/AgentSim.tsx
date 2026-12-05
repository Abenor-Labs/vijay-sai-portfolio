"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const CX = 400, CY = 270, R = 200;
const AGENTS = ["Intake", "Research", "Planner", "Validator", "Critic", "Composer"].map((name, i) => {
  const a = (-90 + i * 60) * (Math.PI / 180);
  return { name, x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R * 0.82 };
});

// [from, to] — -1 is the memory node
const HOPS: [number, number, string][] = [
  [0, -1, "intake → parsed product brief"],
  [-1, 1, "memory → recalled similar past sessions"],
  [1, 2, "research → gathered grounded references"],
  [2, 3, "planner → drafted unit operations"],
  [3, 4, "validator → checked constraints & rules"],
  [4, 2, "critic → sent weak steps back for rework"],
  [2, 5, "planner → revised plan handed to composer"],
  [5, -1, "composer → process flow assembled · session stored"],
];

const pt = (i: number) => (i === -1 ? { x: CX, y: CY } : AGENTS[i]);
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Illustrative simulation of the 6-agent Process Flow with a shared "second brain".
 * Races the agent pipeline (~1 min) against a single long prompt (~7 min) on one simulated clock.
 */
export function AgentSim() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [logs, setLogs] = useState<{ t: string; msg: string }[]>([]);
  const [running, setRunning] = useState(false);

  const build = () => {
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const packet = q(".sim__packet")[0];
    const clockA = q(".sim__clock-a")[0], clockB = q(".sim__clock-b")[0];
    const barA = q(".sim__fill-a")[0], barB = q(".sim__fill-b")[0];
    const SIM = 60, SINGLE = 420, REAL = 6.4; // simulated seconds; real seconds for the agent run
    const clock = { s: 0 };

    tl.current?.kill();
    setLogs([]);
    setRunning(true);
    gsap.set(q(".sim__node"), { "--on": 0 });
    gsap.set(q(".sim__edge"), { strokeDashoffset: 0, opacity: 0.18 });
    gsap.set([barA, barB], { scaleX: 0 });
    gsap.set(packet, { opacity: 0, attr: { cx: pt(0).x, cy: pt(0).y } });

    const t = gsap.timeline({ onComplete: () => setRunning(false) });
    tl.current = t;

    // shared simulated clock
    t.to(clock, {
      s: SIM, duration: REAL, ease: "none",
      onUpdate: () => {
        clockA.textContent = fmt(clock.s);
        clockB.textContent = fmt(clock.s);
        gsap.set(barA, { scaleX: clock.s / SIM });
        gsap.set(barB, { scaleX: clock.s / SINGLE });
      },
    }, 0);

    const hopDur = REAL / HOPS.length;
    HOPS.forEach(([from, to, msg], i) => {
      const a = pt(from), b = pt(to);
      const at = i * hopDur;
      const edge = q(`.sim__edge[data-e="${from}:${to}"]`)[0];
      t.set(packet, { opacity: 1, attr: { cx: a.x, cy: a.y } }, at)
        .to(packet, { attr: { cx: b.x, cy: b.y }, duration: hopDur * 0.8, ease: "power2.inOut" }, at)
        .to(edge, { opacity: 1, duration: 0.2 }, at)
        .to(edge, { opacity: 0.45, duration: 0.6 }, at + hopDur)
        .to(q(`.sim__node[data-n="${to}"]`), { "--on": 1, duration: 0.25, yoyo: true, repeat: 1 }, at + hopDur * 0.75)
        .call(() => setLogs((l) => [...l, { t: fmt(((at + hopDur) / REAL) * SIM), msg }]), [], at + hopDur * 0.8);
    });

    t.set(packet, { opacity: 0 }, REAL)
      .call(() => setLogs((l) => [...l, { t: "1:00", msg: "✓ agents done · single prompt still generating… fast-forwarding" }]), [], REAL);

    // fast-forward the single-prompt run to its 7:00 finish
    const ff = { s: SIM };
    t.to(ff, {
      s: SINGLE, duration: 2.6, ease: "power2.in",
      onUpdate: () => { clockB.textContent = fmt(ff.s); gsap.set(barB, { scaleX: ff.s / SINGLE }); },
    }, REAL + 0.3)
      .call(() => setLogs((l) => [...l, { t: "7:00", msg: "single prompt finished · ~7× slower, no memory" }]), [], REAL + 2.9);
  };

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    ScrollTrigger.create({ trigger: root.current, start: "top 65%", once: true, onEnter: build });
    return () => tl.current?.kill();
  }, { scope: root });

  const edges: [number, number][] = [
    ...AGENTS.map((_, i) => [i, -1] as [number, number]),
    ...AGENTS.map((_, i) => [-1, i] as [number, number]),
    ...HOPS.filter(([a, b]) => a !== -1 && b !== -1).map(([a, b]) => [a, b] as [number, number]),
  ];

  return (
    <div className="sim" ref={root}>
      <div className="sim__stage">
        <svg viewBox="140 45 520 450" className="sim__svg" role="img" aria-label="Illustrative diagram of six agents around a shared memory node, passing work between them.">
          <defs>
            <radialGradient id="memGlow"><stop offset="0" stopColor="#c6ff3d" stopOpacity=".35" /><stop offset="1" stopColor="#c6ff3d" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx={CX} cy={CY} r="120" fill="url(#memGlow)" className="sim__halo" />
          <ellipse cx={CX} cy={CY} rx={R} ry={R * 0.82} fill="none" stroke="rgba(236,235,228,.08)" strokeDasharray="2 6" />
          {edges.map(([a, b]) => {
            const p = pt(a), q2 = pt(b);
            return <line key={`${a}:${b}`} data-e={`${a}:${b}`} className="sim__edge" x1={p.x} y1={p.y} x2={q2.x} y2={q2.y} />;
          })}
          <g className="sim__node sim__node--mem" data-n="-1">
            <circle cx={CX} cy={CY} r="54" />
            <text x={CX} y={CY - 4}>second brain</text>
            <text x={CX} y={CY + 14} className="sim__sub">past sessions</text>
          </g>
          {AGENTS.map((a, i) => (
            <g key={a.name} className="sim__node" data-n={i}>
              <circle cx={a.x} cy={a.y} r="38" />
              <text x={a.x} y={a.y - 3}>{a.name}</text>
              <text x={a.x} y={a.y + 13} className="sim__sub">agent 0{i + 1}</text>
            </g>
          ))}
          <circle className="sim__packet" r="7" cx={pt(0).x} cy={pt(0).y} />
        </svg>
      </div>

      <div className="sim__side">
        <div className="sim__race">
          <div className="sim__lane">
            <div className="sim__lane-h"><span>6 agents + memory</span><b className="sim__clock-a">0:00</b></div>
            <div className="sim__track"><i className="sim__fill-a" /></div>
          </div>
          <div className="sim__lane">
            <div className="sim__lane-h"><span>single prompt</span><b className="sim__clock-b mute">0:00</b></div>
            <div className="sim__track"><i className="sim__fill-b" /></div>
          </div>
        </div>
        <div className="sim__log" aria-live="polite">
          {logs.length === 0 && <p className="mute">waiting for run…</p>}
          {logs.map((l, i) => <p key={i}><span>{l.t}</span>{l.msg}</p>)}
        </div>
        <button className="btn" onClick={build} disabled={running} data-cursor="Run">
          {running ? "Running…" : logs.length ? "Run again" : "Run pipeline"} <span className="btn__arrow">↻</span>
        </button>
        <p className="sim__note">Illustrative model of the Process Flow architecture. Timings are from the resume (7 min → ~1 min); agent roles are simplified.</p>
      </div>
    </div>
  );
}
