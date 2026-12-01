export interface DocSectionAnchor {
  id: string;
  label: string;
}

export interface DocChapter {
  href: string;
  number: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  sections: readonly DocSectionAnchor[];
}

export const DOC_CHAPTERS: readonly [DocChapter, ...DocChapter[]] = [
  {
    href: "/docs",
    number: "01",
    eyebrow: "Overview & Walkthrough",
    title: "Overview & How to Play",
    shortTitle: "Overview & How to Play",
    summary: "Why Parallel exists, how the 120-hour Black Friday shift runs, and how rewind, fork, comparison, and duels work.",
    sections: [
      { id: "premise", label: "Why an undo button" },
      { id: "comparison", label: "Why existing tools fall short" },
      { id: "walkthrough", label: "The Black Friday loop" },
      { id: "moves", label: "Management moves" },
      { id: "modes", label: "Plain English vs Engineering Mode" },
    ],
  },
  {
    href: "/docs/architecture",
    number: "02",
    eyebrow: "Kiroween 2026 · Frankenstein",
    title: "Frankenstein Architecture & Chimera",
    shortTitle: "Frankenstein Architecture",
    summary: "How seven seemingly incompatible paradigms stitch together into one modular monolith where each part is load-bearing.",
    sections: [
      { id: "chimera", label: "The seven-part chimera" },
      { id: "topology", label: "System topology & dependencies" },
      { id: "load-bearing", label: "Remove-a-piece test" },
      { id: "data-model", label: "Event-sourced schema" },
      { id: "security", label: "Capability security model" },
    ],
  },
  {
    href: "/docs/engine-and-ledger",
    number: "03",
    eyebrow: "Core Simulation",
    title: "Engine, Determinism & Double-Entry Ledger",
    shortTitle: "Engine & Double-Entry Ledger",
    summary: "Inside the pure Go discrete-event clock, SplitMix64 streams, SHA-256 tick hashing, reality branching, and 10-account ledger.",
    sections: [
      { id: "pure-engine", label: "Pure Go isolation rules" },
      { id: "tick-clock", label: "Hybrid discrete-event clock" },
      { id: "determinism", label: "Streams, integers & state hashing" },
      { id: "branching", label: "Event sourcing & fork topology" },
      { id: "ledger", label: "10-account double-entry ledger" },
    ],
  },
  {
    href: "/docs/fairness-and-kiro",
    number: "04",
    eyebrow: "Verification & Provenance",
    title: "Human vs AI Fairness & Built with Kiro",
    shortTitle: "Fairness & Built with Kiro",
    summary: "How AI proposals stay strictly auditable, how lockstep duels enforce parity, all 19 invariants, and Kiro spec traceability.",
    sections: [
      { id: "ai-boundary", label: "AI proposes, code executes" },
      { id: "duel-parity", label: "Human vs AI fairness rules" },
      { id: "scoring", label: "Composite scoring & ensembles" },
      { id: "invariants", label: "The 19 non-negotiable invariants" },
      { id: "kiro", label: "Built with Kiro traceability" },
    ],
  },
] as const;

export function findDocChapterIndex(pathname: string): number {
  const normalized = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  const idx = DOC_CHAPTERS.findIndex((c) => c.href === normalized);
  return idx >= 0 ? idx : 0;
}
