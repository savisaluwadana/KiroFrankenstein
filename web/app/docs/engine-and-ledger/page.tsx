import type { Metadata } from "next";
import {
  Callout,
  CodeBlock,
  DocHeader,
  DocSection,
  ForkTopologyDiagram,
  InlineCode,
} from "@/features/docs/DocsPrimitives";

export const metadata: Metadata = {
  title: "Engine, Determinism & Ledger · Parallel Docs",
};

const TICK_EVENTS = [
  { offset: "Any min", priority: "0", event: "Command applied", detail: "Accepted moves from window N-1 execute before any other event at the same minute." },
  { offset: "Any min", priority: "1", event: "Disruption end", detail: "Scheduled or injected outage/surge/absence expires cleanly." },
  { offset: "Any min", priority: "2", event: "Disruption start", detail: "Activates supplier outage, demand surge, or workforce absence." },
  { offset: "Any min", priority: "3", event: "Purchase order receipt", detail: "Inbound stock arrives at the dock; inventory units and moving-average value update." },
  { offset: "Min 05", priority: "4", event: "Demand arrivals", detail: "Draws potential customers from the exogenous demand stream and converts orders." },
  { offset: "Min 30", priority: "5", event: "Fulfilment", detail: "Picks, packs, and ships queued orders up to stock & worker capacity; posts revenue + COGS." },
  { offset: "Min 55", priority: "6", event: "Order cancellation", detail: "Cancels unshipped orders past patience limits (no ledger entry created)." },
  { offset: "Min 58", priority: "7", event: "Hourly accruals", detail: "Posts wages (regular, overtime, temps), marketing spend, and fixed warehouse overhead." },
  { offset: "Min 60", priority: "Boundary", event: "Canonical SHA-256 hash", detail: "Encodes simulation state, emits TickFrame, and opens decision windows if triggered." },
] as const;

const CHART_OF_ACCOUNTS = [
  { id: "1", code: "Cash", kind: "Asset (Debit)", rule: "Opening cash + shipment receipts − purchase receipts − freight − wages − marketing − overhead − service credits." },
  { id: "2", code: "Inventory", kind: "Asset (Debit)", rule: "Sum of per-SKU moving weighted-average inventory values in integer cents." },
  { id: "3", code: "Opening_Equity", kind: "Equity (Credit)", rule: "Balances opening cash plus opening inventory at hour 0." },
  { id: "4", code: "Revenue", kind: "Income (Credit)", rule: "Recognised strictly at shipment (unit price × shipped quantity)." },
  { id: "5", code: "Cost_Of_Goods_Sold", kind: "Expense (Debit)", rule: "Per-SKU moving-average value relieved on shipment; last units take exact remaining value." },
  { id: "6", code: "Labor_Expense", kind: "Expense (Debit)", rule: "Regular shift wages, scheduled overtime, and temporary staff paid in the hour earned." },
  { id: "7", code: "Freight_Expense", kind: "Expense (Debit)", rule: "Delivery and expedited rush charges on supplier purchase orders." },
  { id: "8", code: "Marketing_Expense", kind: "Expense (Debit)", rule: "Active per-product promotional spend accrued each hour." },
  { id: "9", code: "Overhead_Expense", kind: "Expense (Debit)", rule: "Fixed hourly warehouse operating overhead." },
  { id: "10", code: "Service_Credit_Expense", kind: "Expense (Debit)", rule: "Automatic compensation credited when an order ships past its promised window." },
] as const;

export default function DocsEngineAndLedgerPage() {
  return (
    <div>
      <DocHeader
        eyebrow="03 · Core Simulation & Accounting"
        title="Engine, Determinism & Double-Entry Ledger"
        lead="Event sourcing only works if replaying the same inputs always produces the exact same byte-level state. Here is how the Go engine guarantees cross-architecture reproducibility and audited accounting."
        badges={["Engine Version 2", "int64 Cents & Basis Points", "SplitMix64 Named Streams", "10 Balanced Accounts"]}
      />

      <DocSection id="pure-engine" title="Pure Go engine isolation">
        <p>
          Everything inside <InlineCode>backend/internal/sim</InlineCode> is a pure value-transformation package. An automated architecture test (<InlineCode>internal/archtest</InlineCode>) parses imports on every test run and fails the build if <InlineCode>sim</InlineCode> imports anything outside a minimal standard-library allowlist—forbidding{" "}
          <InlineCode>time</InlineCode>, <InlineCode>math/rand</InlineCode>, <InlineCode>os</InlineCode>, <InlineCode>net</InlineCode>, <InlineCode>sync</InlineCode>, and goroutines.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-ivory">
          <li>
            <strong>Zero floating-point state transitions:</strong> CPU architectures such as <InlineCode>arm64</InlineCode> and <InlineCode>amd64</InlineCode> can differ by 1 ULP under fused multiply-add (FMA), which would shatter state hashes. All money is <InlineCode>int64</InlineCode> cents, all rates are integer basis points (<InlineCode>10000 = 100%</InlineCode>), and integer division rounds half-to-even via one shared helper.
          </li>
          <li>
            <strong>Zero map-iteration nondeterminism:</strong> Go randomizes map iteration order intentionally; every state transition and encoder iterates fixed slices or sorted keys.
          </li>
        </ul>
      </DocSection>

      <DocSection
        id="tick-clock"
        title="Hybrid discrete-event clock"
        subtitle="Minute-level event resolution inside deterministic hourly tick boundaries."
      >
        <p>
          Time is an integer count of simulated minutes. Hour <InlineCode>N</InlineCode> spans minutes{" "}
          <InlineCode>[(N-1)*60, N*60)</InlineCode>. Events on the priority queue are ordered deterministically by the tuple{" "}
          <InlineCode>(At, Priority, Seq)</InlineCode>, where <InlineCode>Seq</InlineCode> is a monotonic insertion counter persisted in snapshots:
        </p>

        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Minute Offset</th>
                <th className="p-3.5 font-semibold">Priority</th>
                <th className="p-3.5 font-semibold">Process</th>
                <th className="p-3.5 font-semibold">State Transition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {TICK_EVENTS.map((ev) => (
                <tr key={ev.event}>
                  <td className="p-3.5 font-mono text-xs text-amber whitespace-nowrap">{ev.offset}</td>
                  <td className="p-3.5 font-mono text-xs text-ivory">{ev.priority}</td>
                  <td className="p-3.5 font-medium text-ivory whitespace-nowrap">{ev.event}</td>
                  <td className="p-3.5 text-ivory-dim">{ev.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="determinism" title="Independent SplitMix64 streams & SHA-256 state hashing">
        <p>
          In naive simulations, placing an extra purchase order consumes an extra random number from a shared PRNG, silently mutating future customer arrivals—known as the butterfly-effect RNG bug. Parallel prevents this with two rules:
        </p>
        <ol className="list-decimal space-y-2 pl-5 text-ivory">
          <li>
            <strong>Named independent streams:</strong> A custom <InlineCode>SplitMix64</InlineCode> generator derives four isolated streams—<InlineCode>demand</InlineCode>, <InlineCode>disruption</InlineCode>, <InlineCode>supplier</InlineCode>, and <InlineCode>workforce</InlineCode>—seeded via <InlineCode>worldSeed XOR fnv64a(streamName)</InlineCode>.
          </li>
          <li>
            <strong>Fixed exogenous draw counts:</strong> Demand and disruption streams consume a constant number of draws per tick regardless of manager commands (verified by <InlineCode>drawcount_prop_test.go</InlineCode>).
          </li>
        </ol>
        <p>
          At the end of every simulated hour, the engine writes a canonical big-endian binary encoding of all simulation state—excluding metadata like UUIDs, branch labels, wall-clock timestamps, or AI rationale—and computes its <strong>SHA-256 digest</strong>. Golden hashes are verified in CI on both <InlineCode>linux/amd64</InlineCode> and <InlineCode>arm64</InlineCode>.
        </p>

        <CodeBlock label="Verify deterministic replay from the CLI (zero network required)">
{`# Recompute the forked flagship run from recorded inputs and verify its final SHA-256 hash
cd backend && go run ./cmd/parallel-sim verify \\
  --scenario scenarios/black-friday.json \\
  --inputs scenarios/demo-fork-inputs.json
# -> MATCH`}
        </CodeBlock>
      </DocSection>

      <DocSection id="branching" title="Event sourcing & reality fork topology">
        <ForkTopologyDiagram />
        <p>
          When you fork at Hour 40, no state rows are duplicated. Instead, the child branch stores{" "}
          <InlineCode>parent_id</InlineCode> and <InlineCode>fork_tick = 40</InlineCode>. When assembling the effective input log for the child, <InlineCode>BranchService</InlineCode> reads parent inputs with <InlineCode>effective_tick &lt;= 40</InlineCode> followed by the child&apos;s own inputs (<InlineCode>&gt;= 41</InlineCode>). A cold 120-hour range read replays once across the horizon (<InlineCode>FramesRange</InlineCode>, ~115 ms median on Apple Silicon).
        </p>
      </DocSection>

      <DocSection
        id="ledger"
        title="The 10-account double-entry financial ledger"
        subtitle="Every dollar on screen reconciles to balanced debit and credit lines."
      >
        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">#</th>
                <th className="p-3.5 font-semibold">Account</th>
                <th className="p-3.5 font-semibold">Normal Side</th>
                <th className="p-3.5 font-semibold">Recognition &amp; Valuation Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {CHART_OF_ACCOUNTS.map((a) => (
                <tr key={a.id}>
                  <td className="p-3.5 font-mono text-xs text-ivory-dim">{a.id}</td>
                  <td className="p-3.5 font-mono text-xs text-amber whitespace-nowrap">{a.code}</td>
                  <td className="p-3.5 text-ivory whitespace-nowrap">{a.kind}</td>
                  <td className="p-3.5 text-ivory-dim">{a.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Callout tone="amber" title="Accounting Identities Checked Every Hour">
          Property suites verify four accounting laws after every single tick: (1) total debits equal total credits; (2) cash equals opening cash plus net cash-account postings; (3) total inventory balance equals the sum of per-SKU moving-average values (zero units implies zero cents); and (4){" "}
          <InlineCode>Cash + Inventory == Opening_Equity + Net_Profit</InlineCode>.
        </Callout>
      </DocSection>
    </div>
  );
}
