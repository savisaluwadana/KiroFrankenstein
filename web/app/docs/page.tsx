import type { Metadata } from "next";
import Link from "next/link";
import { Callout, DocHeader, DocSection, InlineCode, StatGrid } from "@/features/docs/DocsPrimitives";

export const metadata: Metadata = {
  title: "Overview & How to Play · Parallel Docs",
};

const TOOL_COMPARISON = [
  {
    approach: "Spreadsheets",
    strength: "Flexible, familiar steady-state math",
    gap: "Queues, stock-outs, and delayed supplier deliveries feed back on each other hour after hour; changing a cell overwrites history with no way to fork.",
  },
  {
    approach: "Static case studies",
    strength: "Clear narrative for teaching concepts",
    gap: "One fixed story. You cannot test a counter-move at Friday 4:00 PM and watch its downstream consequences play out.",
  },
  {
    approach: "Forecasting dashboards",
    strength: "Summarize historical KPIs or point estimates",
    gap: "Report numbers passively without letting an operator act inside decision windows as constraints compound.",
  },
  {
    approach: "Asking an LLM \"what if?\"",
    strength: "Fast, fluent prose",
    gap: "Generates plausible text rather than a computed ledger. Repeated runs drift, and no figure reconciles to double-entry accounting.",
  },
] as const;

const WALKTHROUGH_STEPS = [
  {
    step: "01",
    title: "Briefing or Custom Business Setup",
    body: "Launch the flagship Black Friday Meltdown shift directly from the Briefing screen, or open Customize the business to override starting cash, staffing, prices, or supplier terms within validated bounds. Overrides are stored immutably with the world.",
  },
  {
    step: "02",
    title: "Watch the Isometric Warehouse Run",
    body: "The studio advances hour by hour from Thursday 12:00 AM through Monday night (120 hours). The PixiJS warehouse renders stock stacks, packing stations, waiting orders, and van departures strictly from the server frame for the displayed hour.",
  },
  {
    step: "03",
    title: "Respond Inside Decision Windows",
    body: "Playback pauses automatically at scheduled 4-hour decision moments or when a surprise hits (such as a demand surge, supplier outage, or staff absence). Lock in up to five management moves; accepted moves take effect at the next simulated hour.",
  },
  {
    step: "04",
    title: "Rewind to Any Hour & Fork Reality",
    body: "Scrubbing the timeline rewinds without mutating anything—it is purely a read of past state. Clicking Explore another future creates an independent child branch that inherits history up to the fork hour and diverges cleanly afterward.",
  },
  {
    step: "05",
    title: "Compare Futures, Inspect the Ledger & Duel the AI",
    body: "View Original path (solid ivory) beside Alternative future (dashed amber), open What changed? to inspect observed differences, click any dollar figure to audit the exact double-entry ledger lines behind it, or challenge the AI manager in a lockstep duel.",
  },
] as const;

const MANAGEMENT_MOVES = [
  {
    move: "Order stock",
    wire: "place_purchase_order",
    effect: "Order Headphones, Chargers, Speakers, or Watch bands from the normal or backup supplier. Arrives after the supplier lead time.",
  },
  {
    move: "Change product price",
    wire: "set_price",
    effect: "Reprice a product within scenario bounds to balance unit margin against customer conversion.",
  },
  {
    move: "Rush an open delivery",
    wire: "expedite_purchase_order",
    effect: "Pay freight to shorten remaining lead time on an in-flight purchase order.",
  },
  {
    move: "Schedule overtime",
    wire: "schedule_overtime",
    effect: "Add up to 4 overtime hours per regular worker per hour until changed (0 cancels).",
  },
  {
    move: "Hire temporary staff",
    wire: "hire_temp_workers",
    effect: "Recruit temporary packers; wages accrue immediately while packing capacity increases after onboarding.",
  },
  {
    move: "Run a marketing push",
    wire: "set_marketing_spend",
    effect: "Set hourly promotional spend on a product until changed (0 stops spend).",
  },
] as const;

export default function DocsOverviewPage() {
  return (
    <div>
      <DocHeader
        eyebrow="01 · Overview & Walkthrough"
        title="Reality has no undo button. We built one."
        lead="Parallel is a playable, forkable discrete-event simulation of an e-commerce warehouse navigating a five-day Black Friday crisis—where every dollar traces to a balanced ledger and every counterfactual future is reproducible."
        badges={["120 Simulated Hours", "4 Products · 1 Warehouse", "Event-Sourced Forking", "Human vs AI Duel"]}
      />

      <div className="mt-8">
        <StatGrid
          items={[
            { value: "120 hrs", label: "Simulated horizon", detail: "Thu 12:00 AM to Tue 12:00 AM" },
            { value: "5 moves", label: "Per decision window", detail: "Validated identically for human & AI" },
            { value: "100%", label: "Ledger-backed figures", detail: "Click any money metric to audit lines" },
            { value: "SHA-256", label: "Per-hour state hash", detail: "Identical across arm64 and amd64" },
          ]}
        />
      </div>

      <DocSection id="premise" title="Why an undo button for operations">
        <p>
          Operations managers, students, and teams evaluating AI agents constantly ask:{" "}
          <em>&ldquo;What happens over the next three days if we switch to the backup supplier or hire temps right now?&rdquo;</em>{" "}
          In peak retail weeks, decisions compound nonlinearly—an early stock-out starves packing stations, swells late-order backlogs, and triggers service-credit penalties hours later.
        </p>
        <p>
          Parallel turns that question into an executable model. You manage a single online electronics store selling{" "}
          <strong>Headphones</strong>, <strong>Chargers</strong>, <strong>Speakers</strong>, and <strong>Watch bands</strong>. Three properties distinguish it from conventional business games or AI chat tools:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-ivory">
          <li>
            <strong>Non-destructive rewind and Git-like reality forking:</strong> Rewinding simply reads an earlier hour. Changing history creates a new branch that shares every event up to the fork hour while leaving the original timeline untouched.
          </li>
          <li>
            <strong>Zero scripted outcomes or mocked numbers:</strong> Profit, cash, fill rate, and on-time delivery are computed by a deterministic Go engine over a 10-account double-entry ledger.
          </li>
          <li>
            <strong>Lockstep Human vs AI duels:</strong> You and an AI manager face the exact same customer arrivals, supplier outages, workforce absences, information fields, and 5-move command budget.
          </li>
        </ul>
      </DocSection>

      <DocSection id="comparison" title="Why existing tools fall short">
        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Approach</th>
                <th className="p-3.5 font-semibold">What it does well</th>
                <th className="p-3.5 font-semibold">Where it falls short</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {TOOL_COMPARISON.map((row) => (
                <tr key={row.approach}>
                  <td className="p-3.5 font-medium text-amber whitespace-nowrap">{row.approach}</td>
                  <td className="p-3.5 text-ivory">{row.strength}</td>
                  <td className="p-3.5 text-ivory-dim">{row.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Callout tone="amber" title="Scope & Epistemic Honesty">
          Parallel is a teaching, war-gaming, and agent-evaluation instrument built on transparent synthetic assumptions. Where differences between two forked branches are shown, the UI reports{" "}
          <strong>observed differences</strong>—to isolate the causal impact of one move, fork a reality and alter only that move.
        </Callout>
      </DocSection>

      <DocSection id="walkthrough" title="The Black Friday Meltdown loop">
        <p>
          You can experience the complete core loop in under two minutes from{" "}
          <Link href="/briefing" className="text-amber underline hover:text-amber-hot">
            the Briefing page
          </Link>
          :
        </p>
        <div className="space-y-3">
          {WALKTHROUGH_STEPS.map((s) => (
            <div key={s.step} className="flex gap-4 rounded-[8px] border border-hairline bg-surface p-4">
              <span className="font-mono text-sm font-semibold text-amber">{s.step}</span>
              <div>
                <h3 className="font-display text-lg font-medium text-ivory">{s.title}</h3>
                <p className="mt-1 text-sm text-ivory-dim">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="moves"
        title="Management moves & command budget"
        subtitle="Up to 5 moves per open decision window; accepted commands take effect at hour N + 1."
      >
        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Studio Move</th>
                <th className="p-3.5 font-semibold">Canonical Command</th>
                <th className="p-3.5 font-semibold">Operational Effect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {MANAGEMENT_MOVES.map((m) => (
                <tr key={m.wire}>
                  <td className="p-3.5 font-medium text-ivory whitespace-nowrap">{m.move}</td>
                  <td className="p-3.5">
                    <InlineCode>{m.wire}</InlineCode>
                  </td>
                  <td className="p-3.5 text-ivory-dim">{m.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ivory-dim">
          In addition to management moves, you can inject custom operational surprises (demand surges, supplier outages, or staff absences) into a branch—or symmetrically into both branches of a duel—to stress-test resilience.
        </p>
      </DocSection>

      <DocSection id="modes" title="Plain English by default, Engineering Mode on demand">
        <p>
          By default, the studio speaks plain operational English—automated tests enforce that crisis cards and decision panels never leak internal engine jargon such as <InlineCode>SKU</InlineCode>, <InlineCode>tick</InlineCode>, <InlineCode>stateHash</InlineCode>, or <InlineCode>input_log</InlineCode>.
        </p>
        <p>
          For technical inspection and hackathon verification, clicking the <strong>Engineering Mode</strong> wrench button in the studio or duel header reveals simulated tick indices, canonical SHA-256 state hashes, provenance tags, raw ledger account codes, and engine version metadata.
        </p>
      </DocSection>
    </div>
  );
}
