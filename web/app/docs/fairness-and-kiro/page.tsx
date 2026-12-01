import type { Metadata } from "next";
import {
  AiValidationDiagram,
  Callout,
  CodeBlock,
  DocHeader,
  DocSection,
  InlineCode,
  StatGrid,
} from "@/features/docs/DocsPrimitives";

export const metadata: Metadata = {
  title: "Human vs AI Fairness & Built with Kiro · Parallel Docs",
};

const FAIRNESS_RULES = [
  {
    constraint: "Identical information",
    enforcement: "Both managers receive the exact same Observation struct—neither sees the hidden disruption script or future draws.",
  },
  {
    constraint: "Identical rules & budget",
    enforcement: "Same decision-window hours, same 5-command budget, same supplier lead times, and the exact same sim.Validate gate.",
  },
  {
    constraint: "Common random numbers",
    enforcement: "Potential customer arrivals and exogenous disruptions are identical in both realities; moves only alter order conversion and fulfilment.",
  },
  {
    constraint: "Hidden lockstep windows",
    enforcement: "Both branches advance together. The AI commits when its window opens, but its move stays sealed until the human ends their window.",
  },
  {
    constraint: "Opponent-independent score",
    enforcement: "Each reality is scored against the scenario's fixed profit floor and target—never normalized relative to the opponent.",
  },
] as const;

const INVARIANTS = [
  { id: "INV-1", name: "Determinism", check: "Same scenario, seed, and input_log yield the same SHA-256 hash across runs and arm64/amd64." },
  { id: "INV-2", name: "Replay equivalence", check: "Replaying from hour 0 and resuming from any hash-verified snapshot produce identical hashes." },
  { id: "INV-3", name: "Immutability", check: "Recorded inputs are append-only (enforced by PostgreSQL trigger); rewind is a read, change is a fork." },
  { id: "INV-4", name: "Fork independence", check: "Appending inputs to a child never alters any parent or sibling hash, and vice versa." },
  { id: "INV-5", name: "Fork fidelity", check: "A child forked at hour N matches its parent's exact hour-N state hash." },
  { id: "INV-6", name: "Ledger balance", check: "Total debits equal total credits at the end of every tick." },
  { id: "INV-7", name: "Cash reconciliation", check: "Cash balance equals opening cash plus the sum of all cash-account ledger lines." },
  { id: "INV-8", name: "Inventory conservation", check: "Per SKU: opening + received − shipped − written off = on hand (>= 0)." },
  { id: "INV-9", name: "Order conservation", check: "Orders created = open + shipped + cancelled." },
  { id: "INV-10", name: "Calculated figures", check: "Every money figure returned by the API is a sum or documented formula over ledger entries." },
  { id: "INV-11", name: "Duel parity", check: "Human and AI receive identical decision ticks, observation fields, budgets, and lead times." },
  { id: "INV-12", name: "Exogenous fairness", check: "Customer arrivals and disruptions match across duel branches regardless of manager moves." },
  { id: "INV-13", name: "LLM independence", check: "Engine, replay verifier, ensembles, and rule-based AI run with zero network or LLM config." },
  { id: "INV-14", name: "Validation gate", check: "No human or AI command reaches the engine without passing sim.Validate." },
  { id: "INV-15", name: "Hash scope", check: "State hash excludes IDs, labels, manager kind, timestamps, model names, and rationale." },
  { id: "INV-16", name: "Ensemble determinism", check: "Identical multi-seed ensemble CLI runs emit byte-identical JSON and CSV reports." },
  { id: "INV-17", name: "Comparison parity", check: "Diffs, duels, and ensembles compare at one tick under matching horizon and engine version." },
  { id: "INV-18", name: "Presentation independence", check: "Playback speed, stepping, pausing, and chunk size never change any state hash." },
  { id: "INV-19", name: "Valuation identity", check: "Inventory equals sum of per-SKU WAC values; Cash + Inventory = Opening_Equity + Net_Profit." },
] as const;

export default function DocsFairnessAndKiroPage() {
  return (
    <div>
      <DocHeader
        eyebrow="04 · Verification, Fairness & Kiro Provenance"
        title="Human vs AI Fairness & Built with Kiro"
        lead="In Parallel, an AI manager is held to the exact same laws of physics and accounting as a human operator—and every subsystem traces directly from Kiro steering and formal specifications to property-based tests."
        badges={["Lockstep Parity", "100-Point Composite Score", "19 Invariants", "33 Tagged Property Suites"]}
      />

      <DocSection
        id="ai-boundary"
        title="The AI proposes decisions. Deterministic code executes them."
      >
        <p>
          Both automated opponents implement one tiny Go interface (<InlineCode>policy.Manager</InlineCode>) that accepts an{" "}
          <InlineCode>Observation</InlineCode> and returns proposed commands plus plain-text rationale:
        </p>
        <AiValidationDiagram />
        <ul className="list-disc space-y-2 pl-5 text-ivory">
          <li>
            <strong>Rule-based operations-research manager (<InlineCode>policy/rulebased</InlineCode>):</strong>{" "}
            Computes reorder points and packing capacity coverage purely in Go with zero network dependencies.
          </li>
          <li>
            <strong>Optional LLM manager (<InlineCode>policy/llm</InlineCode>):</strong>{" "}
            Calls an OpenAI-compatible endpoint (such as OpenRouter) outside the service mutex using per-window single-flight deduplication. If the branch advances while the request is in flight, the stale answer is discarded (<InlineCode>409 decision-stale</InlineCode>). On timeout, HTTP error, invalid JSON, schema violation, or budget cap, execution falls back seamlessly to the rule-based manager with provenance{" "}
            <InlineCode>ai_rule_based_fallback</InlineCode>.
          </li>
          <li>
            <strong>Unverified rationale labelling:</strong> Any LLM explanation is rendered strictly as escaped text labelled{" "}
            <em>&ldquo;AI rationale (not verified)&rdquo;</em>—never as an authoritative claim about simulation mechanics.
          </li>
        </ul>
      </DocSection>

      <DocSection id="duel-parity" title="Human vs AI fairness guarantees">
        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Fairness Dimension</th>
                <th className="p-3.5 font-semibold">How the Architecture Enforces It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {FAIRNESS_RULES.map((r) => (
                <tr key={r.constraint}>
                  <td className="p-3.5 font-medium text-amber whitespace-nowrap">{r.constraint}</td>
                  <td className="p-3.5 text-ivory">{r.enforcement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="scoring" title="Composite scoring & multi-seed ensembles">
        <p>
          The duel scoreboard computes a deterministic composite score in hundredths of a point (<InlineCode>0</InlineCode> to{" "}
          <InlineCode>100.00</InlineCode>, with scores within <InlineCode>0.10</InlineCode> declared a tie), always displayed beside the raw underlying metrics:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-display text-2xl font-semibold text-amber">50%</p>
            <p className="mt-1 text-sm font-medium text-ivory">Financial Performance</p>
            <p className="mt-1 text-xs text-ivory-dim">Net profit normalized between the scenario&apos;s fixed profit floor and target.</p>
          </div>
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-display text-2xl font-semibold text-amber">30%</p>
            <p className="mt-1 text-sm font-medium text-ivory">Order Fill Rate</p>
            <p className="mt-1 text-xs text-ivory-dim">Share of due customer units successfully shipped across the horizon.</p>
          </div>
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-display text-2xl font-semibold text-amber">20%</p>
            <p className="mt-1 text-sm font-medium text-ivory">On-Time Delivery</p>
            <p className="mt-1 text-xs text-ivory-dim">Share of due customer orders shipped within their promised delivery window.</p>
          </div>
        </div>
        <p className="text-sm text-ivory-dim">
          Beyond single runs, <InlineCode>parallel-sim ensemble</InlineCode> evaluates paired seeds across a fixed replay plan and the adaptive rule-based policy, reproducing the committed 20-seed flagship report (<InlineCode>ensemble-flagship-20.json</InlineCode>) byte for byte in CI.
        </p>
      </DocSection>

      <DocSection
        id="invariants"
        title="The 19 non-negotiable simulation invariants"
        subtitle="Defined in .kiro/steering/simulation-invariants.md and verified continuously in CI."
      >
        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3 font-semibold">ID</th>
                <th className="p-3 font-semibold">Invariant</th>
                <th className="p-3 font-semibold">Guarantee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {INVARIANTS.map((inv) => (
                <tr key={inv.id}>
                  <td className="p-3 font-mono text-xs text-sage whitespace-nowrap">{inv.id}</td>
                  <td className="p-3 font-medium text-ivory whitespace-nowrap">{inv.name}</td>
                  <td className="p-3 text-ivory-dim">{inv.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="kiro" title="Built with Kiro: spec-driven engineering provenance">
        <p>
          Parallel was engineered end-to-end through Kiro&apos;s spec-driven workflow—moving systematically from steering guardrails to formal EARS requirements, correctness properties, dependency-ordered tasks, and delegated subagent execution across milestones M0 through M7:
        </p>

        <StatGrid
          items={[
            { value: "7", label: "Steering files", detail: "product, tech, structure, invariants, security, UI, hackathon" },
            { value: "43", label: "Formal requirements", detail: "326+ numbered acceptance criteria" },
            { value: "41", label: "Design properties", detail: "33 tagged directly in test suites" },
            { value: "40", label: "Go rapid suites", detail: "+ Vitest & Playwright E2E verification" },
          ]}
        />

        <Callout tone="sage" title="Real Bugs Caught by Spec-Guided Property & Concurrency Tests">
          <ul className="list-disc space-y-1.5 pl-4">
            <li>
              <strong>Snapshot aliasing bug (<InlineCode>30ef0d1</InlineCode>):</strong> The <em>snapshot resume equals full replay</em> property test caught shared slice references inside <InlineCode>State.clone</InlineCode> that example tests missed.
            </li>
            <li>
              <strong>PostgreSQL concurrency races (<InlineCode>00006</InlineCode>):</strong> Real concurrent window tests exposed a <InlineCode>CHECK (BETWEEN 0 AND 1)</InlineCode> failure after stale LLM retries and a unique-constraint collision when two workers resolved one window.
            </li>
            <li>
              <strong>16× range-read speedup (<InlineCode>2bece20</InlineCode>):</strong> Benchmarks showed cold 120-frame loads replaying once per frame (1,881 ms); <InlineCode>FramesRange</InlineCode> reduced cold reads to one pass (~114.6 ms median).
            </li>
          </ul>
        </Callout>

        <CodeBlock label="Re-verify Kiro traceability & test suites locally">
{`# Count distinct design properties tagged across Go and TypeScript test suites
grep -rhoE 'Feature: parallel-simulation-mvp, Property [0-9]+' backend web \\
  --include='*.go' --include='*.ts' --include='*.tsx' --exclude-dir=node_modules | sort -u | wc -l

# Run pure engine & property tests, frontend unit tests, and doc link checks
cd backend && go test ./...
cd ../web && npm run test
../scripts/check-docs.sh`}
        </CodeBlock>
      </DocSection>
    </div>
  );
}
