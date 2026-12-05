const NODES = [
  { x: 20, y: 120, w: 130, h: 60, t: "User idea", s: "product brief" },
  { x: 215, y: 120, w: 130, h: 60, t: "Planner", s: "route + memory" },
  { x: 420, y: 35, w: 140, h: 50, t: "Research agent", s: "empirical data" },
  { x: 420, y: 125, w: 140, h: 50, t: "pgvector RAG", s: "grounded retrieval", hl: true },
  { x: 420, y: 215, w: 140, h: 50, t: "Formulation", s: "research formulas" },
  { x: 640, y: 120, w: 140, h: 60, t: "Rules + critic", s: "junk removal · FSSAI" },
  { x: 845, y: 120, w: 135, h: 60, t: "Grounded", s: "report", solid: true },
];

const PATHS = [
  "M150,150 L215,150",
  "M345,150 C380,150 380,60 420,60",
  "M345,150 L420,150",
  "M345,150 C380,150 380,240 420,240",
  "M560,60 C600,60 600,150 640,150",
  "M560,150 L640,150",
  "M560,240 C600,240 600,150 640,150",
  "M780,150 L845,150",
];

/** Simplified FoodConsulting.ai agent pipeline with flowing edges. */
export function PipelineDiagram() {
  return (
    <svg viewBox="0 0 1000 300" role="img" aria-label="FoodConsulting.ai architecture: user input flows to a planner, through specialised agents and a pgvector retrieval layer, into rule checks and a grounded report.">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#c6ff3d" />
        </marker>
      </defs>
      <g fill="none" stroke="#c6ff3d" strokeWidth="1.4" markerEnd="url(#ah)">
        {PATHS.map((d) => <path key={d} className="flow-path" d={d} />)}
      </g>
      <g stroke="rgba(236,235,228,.25)" strokeDasharray="3 4" fill="none">
        <path d="M490,85 L490,125" /><path d="M490,175 L490,215" />
      </g>
      <g fontFamily="var(--font-jetbrains), monospace" fontSize="13" fill="#ecebe4" textAnchor="middle">
        {NODES.map((n) => {
          const cx = n.x + n.w / 2;
          const top = n.y + n.h / 2 - 3;
          return (
            <g className="flow-node" key={n.t}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="6"
                fill={n.solid ? "#c6ff3d" : "#111317"}
                stroke={n.solid || n.hl ? "#c6ff3d" : "rgba(236,235,228,.25)"} />
              <text x={cx} y={top} fill={n.solid ? "#0a0b0d" : n.hl ? "#c6ff3d" : undefined}>{n.t}</text>
              <text x={cx} y={top + 17} fontSize="10" fill={n.solid ? "#0a0b0d" : "#7e7f79"}>{n.s}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
