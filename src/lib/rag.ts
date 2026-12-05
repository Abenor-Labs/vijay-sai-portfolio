/**
 * Tiny in-browser retrieval engine over the resume.
 * Honest by design: BM25 lexical retrieval + extractive answers. No LLM, no network.
 */
import { EDUCATION, MODULES, PROFILE, PROJECTS, ROLES, SKILLS } from "./data";

export type Chunk = { id: string; source: string; title: string; text: string; href?: string; keywords?: string };

const SUMMARY =
  "AI Engineer specializing in Generative AI, LLM applications, Retrieval-Augmented Generation (RAG), and backend development. Experienced in building AI-powered SaaS workflows, multi-agent LLM systems, and domain-specific knowledge bases using Python, FastAPI, LangChain, and PostgreSQL/pgvector. Focused on practical AI applications that combine LLM capabilities with structured data, retrieval systems, and deterministic business logic.";

export const CHUNKS: Chunk[] = [
  { id: "summary", source: "Resume · Summary", title: "Professional summary", text: SUMMARY, href: "/about" },
  ...ROLES.map((r, ri) => ({
    id: `role-${ri}`,
    source: `${r.title} · ${r.org}`,
    title: `${r.title} at ${r.org}`,
    text: `As ${r.title} at ${r.org.replace(/\./g, "")} (${r.when.replace(" · India", "")}): ${(r.summary ?? "").replace(/\.$/, "")}. Highlights: ${r.bullets.map((b) => (b.lead ?? "").replace(/:$/, "")).filter(Boolean).join(", ") || r.bullets[0].text}.`,
    keywords: `${r.org} ${r.org} work built job role`,
    href: "/experience",
  })),
  ...ROLES.flatMap((r, ri) =>
    r.bullets.map((b, bi) => ({
      id: `role-${ri}-${bi}`,
      source: `${r.title} · ${r.org}`,
      title: b.lead ? b.lead.replace(/:$/, "") : `${r.title} at ${r.org}`,
      text: `${b.lead ? b.lead + " " : ""}${b.text}`,
      keywords: `${r.title} ${r.org} ${r.when}`,
      href: "/experience",
    })),
  ),
  ...MODULES.map((m, i) => ({
    id: `module-${i}`,
    source: "FoodConsulting.ai · module",
    title: m.title,
    text: `${m.title} (${m.tag}) in FoodConsulting.ai: ${m.body} Result: ${m.metric} ${m.metricNote}.`,
    href: "/work",
  })),
  ...PROJECTS.map((p, i) => ({
    id: `project-${i}`,
    source: "Project · GitHub",
    title: p.title,
    text: `${p.title} project (${p.tags.join(", ")}): ${p.body}`,
    href: p.url,
  })),
  ...SKILLS.map((s, i) => ({
    id: `skills-${i}`,
    source: "Skills",
    title: s.group,
    text: `${s.group} skills: ${s.items.join(", ")}.`,
    href: "/about",
  })),
  {
    id: "education", source: "Education", title: EDUCATION.school,
    text: `Studied ${EDUCATION.degree}, specialising in ${EDUCATION.spec}, at ${EDUCATION.school} (${EDUCATION.years.replace(" — ", "–")}), graduating with a CGPA of ${EDUCATION.cgpa}/10.`,
    href: "/about",
  },
  {
    id: "contact", source: "Contact", title: "How to reach Vijay",
    text: `Email ${PROFILE.email}, LinkedIn ${PROFILE.linkedin}, GitHub ${PROFILE.github}. Based in ${PROFILE.location}, India. Open to conversations about GenAI, RAG and agent systems; hire, collaborate or get in touch through the contact page.`,
    href: "/contact",
  },
  {
    id: "foodconsulting", source: "FoodConsulting.ai · overview", title: "FoodConsulting.ai",
    text: "FoodConsulting.ai is an AI-powered food product development and market intelligence SaaS platform. Vijay helped evolve it from an LLM-call-backed product into a reliable system where every module runs on dedicated, research-backed logic instead of single prompts, covering ideation, formulation, process development, FSSAI compliance, market research and trend intelligence. Stack: Python, FastAPI, Gemini, OpenRouter, PostgreSQL, pgvector, RAG, multi-agent systems, Firecrawl, Playwright, BeautifulSoup.",
    href: "/work",
  },
];

/* ---------------- tokenisation ---------------- */
const STOP = new Set("a an and are as at be by can do does did for from has have he his how i in is it its of on or that the this to was what when where which who why will with you your me my about tell show give any vijay sai nuni".split(" "));

const SYNONYMS: Record<string, string[]> = {
  rag: ["retrieval", "augmented", "generation"],
  retrieval: ["rag"],
  agent: ["multi", "agents"],
  agents: ["agent", "multi"],
  llm: ["llms", "language", "model"],
  genai: ["generative", "ai"],
  vector: ["pgvector", "pinecone", "embeddings"],
  database: ["postgresql", "pgvector", "databases"],
  db: ["postgresql", "pgvector"],
  postgres: ["postgresql"],
  job: ["role", "developer", "intern"],
  work: ["role", "developer", "experience"],
  experience: ["role", "developer", "intern"],
  company: ["solutionbuggy", "upgrad"],
  contact: ["email", "linkedin", "reach"],
  hire: ["contact", "email", "reach"],
  email: ["contact"],
  where: ["based", "bengaluru"],
  location: ["based", "bengaluru"],
  live: ["based", "bengaluru"],
  study: ["education", "university", "degree"],
  college: ["university", "education"],
  degree: ["education", "b.tech"],
  gpa: ["cgpa"],
  fast: ["time", "min", "response"],
  speed: ["time", "min", "response"],
  accuracy: ["accuracy", "credibility"],
  scrape: ["scraping", "scraped", "firecrawl", "playwright"],
  scraping: ["scrape", "scraped", "firecrawl"],
  ml: ["machine", "learning"],
  stack: ["skills", "python", "fastapi"],
  skills: ["skills"],
  tools: ["tools", "docker", "git"],
  food: ["foodconsulting", "fssai", "ingredient"],
  compliance: ["fssai", "label", "regulation"],
  python: ["python"],
  // academics
  topper: ["cgpa", "education", "university"],
  grade: ["cgpa", "education"], grades: ["cgpa", "education"], marks: ["cgpa", "education"],
  score: ["cgpa"], rank: ["cgpa", "education"], academic: ["cgpa", "education", "university"],
  academics: ["cgpa", "education", "university"], student: ["education", "university"],
  graduate: ["education", "b.tech", "university"], graduated: ["education", "b.tech"], qualification: ["education", "degree"],
  // profile
  who: ["summary", "engineer"], about: ["summary"], introduce: ["summary"], background: ["summary", "education"],
  strength: ["specializing", "focused", "summary"], strengths: ["specializing", "focused"], good: ["specializing", "skills"],
  expert: ["specializing", "skills"], expertise: ["specializing", "skills"], specialise: ["specializing"], specialize: ["specializing"],
  years: ["oct", "2025", "2026"], senior: ["developer", "engineer"], fresher: ["education", "intern"],
  // work
  internship: ["intern", "upgrad"], employer: ["solutionbuggy", "upgrad"], current: ["solutionbuggy", "developer"],
  achievement: ["accuracy", "reduced", "cut"], achievements: ["accuracy", "reduced", "cut"], impact: ["accuracy", "time", "reduced"],
  project: ["projects", "github"], built: ["built", "developed"], build: ["built", "developed"], made: ["built", "developed"],
  github: ["github", "project"], portfolio: ["project", "github"],
  // tech
  ai: ["llm", "generative"], gpt: ["llm", "openrouter"], openai: ["llm", "openrouter"], chatbot: ["llm", "rag", "assistant"],
  embedding: ["embeddings", "vector"], embeddings: ["vector", "retrieval"], search: ["retrieval", "semantic"],
  backend: ["fastapi", "flask", "rest"], api: ["fastapi", "rest"], apis: ["fastapi", "rest"],
  cloud: ["aws", "azure"], deploy: ["docker", "aws", "azure"], deployment: ["docker", "aws", "azure"],
  dashboard: ["streamlit", "power"], visualization: ["plotly", "matplotlib", "streamlit"],
  deep: ["pytorch", "tensorflow", "cnn"], vision: ["cnn", "label", "extraction"], nlp: ["llm", "transformers", "hugging"],
  data: ["pandas", "analysis", "analyst"], analytics: ["analyst", "dashboards"], sql: ["sql", "postgresql"],
  // contact
  phone: ["contact"], call: ["contact"], reach: ["contact", "email"], available: ["open", "contact"], hiring: ["contact", "open"],
  linkedin: ["linkedin", "contact"], resume: ["summary"], cv: ["summary"],
};

function stem(w: string) {
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith("es")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

export function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .split(/[\s-]+/)
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w && !STOP.has(w));
}

/* ---------------- BM25 index ---------------- */
const K1 = 1.4, B = 0.75;
const docs = CHUNKS.map((c) => tokenize(`${c.title} ${c.text} ${c.keywords ?? ""}`).map(stem));
const avgLen = docs.reduce((s, d) => s + d.length, 0) / docs.length;
const df = new Map<string, number>();
docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
const idf = (t: string) => {
  const n = df.get(t) ?? 0;
  return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
};

export type Hit = { chunk: Chunk; score: number; norm: number };

const VOCAB = [...df.keys()];

function editDistance(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

/** Closest indexed term for a likely typo (e.g. "pgvecter" → "pgvector"). */
function correct(t: string) {
  if (t.length < 4 || df.has(t)) return null;
  let best: string | null = null, bestD = t.length >= 7 ? 2 : 1;
  for (const v of VOCAB) {
    const d = editDistance(t, v);
    if (d <= bestD && (best === null || d < bestD)) { best = v; bestD = d; }
  }
  return best;
}

export function expandQuery(q: string) {
  const base = tokenize(q);
  const expanded = new Set<string>();
  const fixes: string[] = [];
  base.forEach((t) => {
    const st = stem(t);
    expanded.add(st);
    (SYNONYMS[t] ?? SYNONYMS[st] ?? []).forEach((s) => expanded.add(stem(s)));
    if (!SYNONYMS[t] && !df.has(st)) {
      const fix = correct(st);
      if (fix) { expanded.add(fix); fixes.push(`${t}→${fix}`); }
    }
  });
  return { base, terms: [...expanded], fixes };
}

export function retrieve(q: string, k = 3): { hits: Hit[]; terms: string[]; base: string[]; fixes: string[] } {
  const { base, terms, fixes } = expandQuery(q);
  const scored = docs.map((d, i) => {
    const tf = new Map<string, number>();
    d.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1));
    let s = 0;
    for (const t of terms) {
      const f = tf.get(t);
      if (!f) continue;
      const w = base.map(stem).includes(t) ? 1 : 0.55; // synonyms & typo fixes weigh less
      s += w * idf(t) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.length) / avgLen)));
    }
    return { chunk: CHUNKS[i], score: s, norm: 0 };
  });
  const top = scored.filter((h) => h.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
  const max = top[0]?.score || 1;
  top.forEach((h) => (h.norm = h.score / max));
  return { hits: top, terms, base, fixes };
}

/** Extractive answer: best-matching sentences from the top chunks, with citation markers. */
export function compose(q: string, hits: Hit[]) {
  if (!hits.length) {
    return "Nothing in the resume matches that. Try asking about RAG, agents, FoodConsulting.ai, skills, education or how to get in touch.";
  }
  const qTerms = new Set(expandQuery(q).terms);
  const parts: string[] = [];
  hits.forEach((h, i) => {
    const sentences = h.chunk.text.split(/(?<=[.!?])\s+(?=[A-Z])/);
    const ranked = sentences
      .map((s) => ({ s, sc: tokenize(s).map(stem).filter((t) => qTerms.has(t)).length }))
      .sort((a, b) => b.sc - a.sc || b.s.length - a.s.length);
    const pick = ranked[0].sc > 0 ? ranked[0].s : sentences[0];
    if (i === 0 || h.norm > 0.45) parts.push(`${pick.trim()} [${i + 1}]`);
  });
  return parts.join(" ");
}

export const SUGGESTIONS = [
  "What did he build at SolutionBuggy?",
  "Does he know pgvector?",
  "How fast is the Process Flow?",
  "Multi-agent RAG experience?",
  "Where did he study?",
  "How do I contact him?",
];
