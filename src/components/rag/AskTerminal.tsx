"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { CHUNKS, compose, retrieve, SUGGESTIONS, type Hit } from "@/lib/rag";
import { usePageTransition } from "@/components/shell/TransitionProvider";
import { NAV, PROFILE } from "@/lib/data";

type Step = { label: string; detail: string; ms: number };
type Rag = {
  kind: "rag"; id: number; q: string; steps: Step[]; shown: number;
  hits: Hit[]; answer: string; typed: number; done: boolean;
};
type Entry =
  | { kind: "cmd"; id: number; text: string }
  | { kind: "sys"; id: number; text: string; tone?: "ok" | "err" }
  | Rag;

const HELP = [
  "ask anything about Vijay's work, e.g. \"does he know pgvector?\"",
  "go <page>      → home · about · experience · work · contact",
  "resume         → download the PDF resume",
  "email | github | linkedin",
  "clear          → wipe the screen",
].join("\n");

const shortModel = (m: string) => m.split("/").pop()!.replace(/:free$/, "");

let uid = 0;

/**
 * Resume RAG terminal.
 * Retrieval (BM25) runs in the browser; generation streams from /api/ask (grounded LLM).
 * If the API is unavailable it falls back to a local extractive answer.
 */
export function AskTerminal({ compact = false, autoFocus = false, onNavigate }: { compact?: boolean; autoFocus?: boolean; onNavigate?: () => void }) {
  const { navigate } = usePageTransition();
  const [entries, setEntries] = useState<Entry[]>([
    { kind: "sys", id: uid++, text: `vijay-rag v2 · ${CHUNKS.length} chunks indexed · bm25 retrieval → grounded llm\ntype a question or "help"` },
  ]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);
  const aborts = useRef<AbortController[]>([]);

  useEffect(() => () => {
    timers.current.forEach((t) => { clearTimeout(t); clearInterval(t); });
    aborts.current.forEach((a) => a.abort());
  }, []);
  useEffect(() => { if (autoFocus) input.current?.focus({ preventScroll: true }); }, [autoFocus]);
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const push = (e: Entry) => setEntries((xs) => [...xs, e]);
  const patch = (id: number, fn: (e: Rag) => Partial<Rag>) =>
    setEntries((xs) => xs.map((e) => (e.id === id && e.kind === "rag" ? { ...e, ...fn(e) } : e)));
  const setGenStep = (id: number, detail: string) =>
    patch(id, (e) => ({ steps: e.steps.map((s, i) => (i === e.steps.length - 1 ? { ...s, detail } : s)) }));

  const go = (href: string) => { onNavigate?.(); navigate(href); };

  function runCommand(raw: string): boolean {
    const t = raw.trim().toLowerCase();
    if (t === "help" || t === "?") { push({ kind: "sys", id: uid++, text: HELP }); return true; }
    if (t === "clear" || t === "cls") { setEntries([]); return true; }
    if (t === "resume" || t === "cv") {
      push({ kind: "sys", id: uid++, text: "↓ downloading Nuni_V_Vijay_Sai_Resume.pdf", tone: "ok" });
      const a = document.createElement("a");
      a.href = "/Nuni_V_Vijay_Sai_Resume.pdf"; a.download = "Nuni_V_Vijay_Sai_Resume.pdf"; a.click();
      return true;
    }
    if (t === "email") { window.location.href = `mailto:${PROFILE.email}`; push({ kind: "sys", id: uid++, text: `opening mail → ${PROFILE.email}`, tone: "ok" }); return true; }
    if (t === "github" || t === "linkedin") {
      window.open(t === "github" ? PROFILE.github : PROFILE.linkedin, "_blank", "noopener");
      push({ kind: "sys", id: uid++, text: `opening ${t} ↗`, tone: "ok" });
      return true;
    }
    const m = t.match(/^(?:go|cd|open)\s+\/?(\w+)$/) || t.match(/^\/(\w*)$/);
    if (m) {
      const target = NAV.find((n) => n.label.toLowerCase() === (m[1] || "home"));
      if (target) { push({ kind: "sys", id: uid++, text: `routing → ${target.href}`, tone: "ok" }); later(() => go(target.href), 350); }
      else push({ kind: "sys", id: uid++, text: `no page "${m[1]}". try: ${NAV.map((n) => n.label.toLowerCase()).join(" · ")}`, tone: "err" });
      return true;
    }
    return false;
  }

  function ask(q: string) {
    const query = q.trim().slice(0, 300);
    if (!query || busy) return;
    setValue("");
    push({ kind: "cmd", id: uid++, text: query });
    if (runCommand(query)) return;

    setBusy(true);
    const t0 = performance.now();
    const { hits, terms, base, fixes } = retrieve(query, 3);
    const dt = Math.max(1, Math.round(performance.now() - t0));
    const extra = terms.filter((x) => !base.includes(x)).slice(0, 4);
    const steps: Step[] = [
      { label: "tokenize", detail: `[${base.slice(0, 6).join(", ") || "∅"}]`, ms: 1 },
      { label: "expand", detail: [fixes.length ? `fix ${fixes.join(" ")}` : "", extra.length ? `+${extra.join(" +")}` : ""].filter(Boolean).join(" · ") || "no synonyms", ms: 1 },
      { label: "bm25", detail: `${CHUNKS.length} chunks scored`, ms: dt },
      { label: "top_k", detail: hits.length ? `${hits.length} hit${hits.length > 1 ? "s" : ""} → context` : "0 hits → profile summary", ms: 0 },
      { label: "generate", detail: "llm · connecting…", ms: 0 },
    ];
    const id = uid++;
    push({ kind: "rag", id, q: query, steps, shown: 0, hits, answer: "", typed: 0, done: false });
    steps.forEach((_, i) => later(() => patch(id, () => ({ shown: i + 1 })), 200 * (i + 1)));

    // generation runs in parallel with the step animation
    const live = { text: "", done: false };
    const ctrl = new AbortController();
    aborts.current.push(ctrl);
    const started = performance.now();
    (async () => {
      try {
        const res = await fetch("/api/ask", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ question: query }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body || (res.headers.get("content-type") || "").includes("json")) throw new Error("fallback");
        const model = shortModel(res.headers.get("x-model") || "llm");
        const cached = res.headers.get("x-cache") === "hit";
        later(() => setGenStep(id, `llm · ${model}${cached ? " · cached" : ""} · grounded`), 0);
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          live.text += dec.decode(value, { stream: true });
        }
        if (!live.text.trim()) throw new Error("empty");
        const secs = ((performance.now() - started) / 1000).toFixed(1);
        later(() => setGenStep(id, `llm · ${model}${cached ? " · cached" : ""} · grounded · ${secs}s`), 0);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        live.text = compose(query, hits);
        later(() => setGenStep(id, "extractive · offline fallback"), 0);
      }
      live.done = true;
    })();

    // typewriter: reveals whatever has streamed in so far
    later(() => {
      let typed = 0;
      const iv = window.setInterval(() => {
        typed = Math.min(live.text.length, typed + 3);
        const finished = live.done && typed >= live.text.length;
        patch(id, () => ({ answer: live.text, typed, done: finished }));
        if (finished) { clearInterval(iv); setBusy(false); }
      }, 16);
      timers.current.push(iv);
    }, 200 * steps.length + 150);
  }

  const renderAnswer = (text: string, hits: Hit[]) =>
    text.split(/(\[\d\])/).map((part, i) => {
      const m = part.match(/^\[(\d)\]$/);
      if (!m) return <span key={i}>{part}</span>;
      const h = hits[Number(m[1]) - 1];
      return <sup key={i} className="term__cite" title={h?.chunk.source}>{m[1]}</sup>;
    });

  return (
    <div className={clsx("term", compact && "term--compact")} onClick={() => input.current?.focus({ preventScroll: true })}>
      <div className="term__bar">
        <span className="term__dots"><i /><i /><i /></span>
        <span>~/vijay-sai · ask-my-resume</span>
        <span className="term__badge">bm25 + llm</span>
      </div>

      <div className="term__body" ref={scroller} data-lenis-prevent>
        {entries.map((e) => {
          if (e.kind === "cmd") return <div key={e.id} className="term__cmd"><span className="term__prompt">❯</span>{e.text}</div>;
          if (e.kind === "sys") return <pre key={e.id} className={clsx("term__sys", e.tone && `is-${e.tone}`)}>{e.text}</pre>;
          return (
            <div key={e.id} className="term__rag">
              {e.steps.slice(0, e.shown).map((s) => (
                <div key={s.label} className="term__step">
                  <span className="term__step-l">▸ {s.label}</span>
                  <span className={clsx("term__step-d", s.detail.endsWith("…") && "is-pending")}>{s.detail}</span>
                  <span className="term__step-ms">{s.ms ? `${s.ms}ms` : ""}</span>
                </div>
              ))}
              {e.shown >= 4 && e.hits.length > 0 && (
                <div className="term__hits">
                  {e.hits.map((h, i) => (
                    <div key={h.chunk.id} className="term__hit">
                      <span className="term__hit-n">[{i + 1}]</span>
                      <span className="term__hit-t">{h.chunk.title}<small>{h.chunk.source}</small></span>
                      <span className="term__bar-wrap"><span className="term__bar-fill" style={{ width: `${Math.round(h.norm * 100)}%` }} /></span>
                      <span className="term__hit-s">{h.score.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
              {e.shown >= 5 && !e.done && e.typed === 0 && <p className="term__thinking">generating<span className="term__caret" /></p>}
              {e.typed > 0 && (
                <p className="term__answer">
                  {renderAnswer(e.answer.slice(0, e.typed), e.hits)}
                  {!e.done && <span className="term__caret" />}
                </p>
              )}
              {e.done && e.hits.length > 0 && (
                <div className="term__sources">
                  {e.hits.map((h, i) =>
                    h.chunk.href?.startsWith("/") ? (
                      <button key={h.chunk.id} onClick={(ev) => { ev.stopPropagation(); go(h.chunk.href!); }}>[{i + 1}] {h.chunk.title} →</button>
                    ) : (
                      <a key={h.chunk.id} href={h.chunk.href} target="_blank" rel="noopener noreferrer" onClick={(ev) => ev.stopPropagation()}>[{i + 1}] {h.chunk.title} ↗</a>
                    ),
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="term__chips">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={(ev) => { ev.stopPropagation(); ask(s); }} disabled={busy}>{s}</button>
        ))}
      </div>

      <form className="term__input" onSubmit={(e) => { e.preventDefault(); ask(value); }}>
        <span className="term__prompt">❯</span>
        <input
          ref={input}
          value={value}
          maxLength={300}
          onChange={(e) => setValue(e.target.value)}
          placeholder={busy ? "retrieving…" : "ask about RAG, agents, skills…  or type help"}
          aria-label="Ask a question about Vijay's resume"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" disabled={busy || !value.trim()} aria-label="Run query">↵</button>
      </form>
    </div>
  );
}
