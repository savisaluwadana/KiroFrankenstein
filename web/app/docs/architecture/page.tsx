import type { Metadata } from "next";
import {
  Callout,
  DocHeader,
  DocSection,
  InlineCode,
  SystemArchDiagram,
} from "@/features/docs/DocsPrimitives";

export const metadata: Metadata = {
  title: "Frankenstein Architecture · Parallel Docs",
};

const CHIMERA_PARTS = [
  {
    idea: "1. Discrete-event simulation",
    tension: "Demands mutable, continuously evolving event queues and state.",
    mechanism: "backend/internal/sim (StepTick, eventqueue.go) advancing on an integer simulated-minute clock.",
  },
  {
    idea: "2. Immutable event sourcing",
    tension: "Demands append-only history and forbids mutating past records.",
    mechanism: "PostgreSQL input_log with UPDATE/DELETE/TRUNCATE rejection triggers, branch forking (app/fork.go), and hash-checked snapshots.",
  },
  {
    idea: "3. Double-entry accounting",
    tension: "Audited integer cents vs. fluid floating-point game economies.",
    mechanism: "sim/ledger.go & valuation.go: 10 balanced accounts, int64 cents, moving weighted-average inventory cost, clickable UI drill-downs.",
  },
  {
    idea: "4. 2D game rendering (PixiJS 8)",
    tension: "60fps visual animation vs. a discrete hourly authoritative server model.",
    mechanism: "web/features/world-view/scene/* renders strictly server-computed TickFrames; decorative interpolation never alters counts or results.",
  },
  {
    idea: "5. Operations research",
    tension: "Classical reorder-point & capacity policies vs. generative AI agents.",
    mechanism: "backend/internal/policy/rulebased: pure, zero-network baseline opponent and deterministic fallback.",
  },
  {
    idea: "6. Agentic LLM proposals",
    tension: "Non-deterministic text generation vs. bit-exact cross-CPU replay.",
    mechanism: "backend/internal/policy/llm proposes JSON outside the service lock; sim.Validate gates commands and records accepted inputs so replay never calls the LLM.",
  },
  {
    idea: "7. Chaos fault injection",
    tension: "DevOps resilience fault injection repurposed into an interactive business crisis.",
    mechanism: "sim/disruptions.go & app/disruptions.go: hidden scheduled and user-injected supplier outages, demand surges, and workforce absences.",
  },
] as const;

const PACKAGES = [
  {
    pkg: "internal/sim",
    role: "Pure simulation engine, queue, SplitMix64 RNG, ledger, metrics, validator, SHA-256 encoder",
    constraint: "Stdlib allowlist enforced by internal/archtest. Zero I/O, wall clock, floats, or goroutines.",
  },
  {
    pkg: "internal/policy",
    role: "Manager interface (Observation -> proposed Commands) + rulebased and llm implementations",
    constraint: "Proposals only; cannot mutate engine state directly.",
  },
  {
    pkg: "internal/app",
    role: "Worlds, branches, fork, lockstep duels, diffs, multi-seed ensembles, LLM token budgets",
    constraint: "Defines repository ports; releases mutex during external LLM single-flight requests.",
  },
  {
    pkg: "internal/store/{memory,postgres}",
    role: "In-memory and pgx PostgreSQL 16 adapters verified against one shared contract suite",
    constraint: "Runtime DB role parallel_app has no DDL rights and cannot mutate input_log.",
  },
  {
    pkg: "internal/httpapi",
    role: "Chi REST /api/v1 routes, Server-Sent Events (SSE), RFC 9457 problem+json, capability guards",
    constraint: "256 KiB strict JSON bodies, per-IP rate limits via trusted CLIENT_IP_HEADER.",
  },
] as const;

export default function DocsArchitecturePage() {
  return (
    <div>
      <DocHeader
        eyebrow="02 · Kiroween 2026 · Frankenstein Category"
        title="Frankenstein Architecture & Chimera"
        lead="The Frankenstein category challenges builders to stitch seemingly incompatible technologies into one unexpectedly useful system where integrations are load-bearing rather than cosmetic."
        badges={["Modular Go Monolith", "Next.js 16 + PixiJS 8", "PostgreSQL 16 + Goose", "OpenAPI 3.1 Contract"]}
      />

      <DocSection
        id="chimera"
        title="The seven-part chimera"
        subtitle="Why each stitched discipline clashes on paper—and how Parallel reconciles them."
      >
        <p>
          In isolation, immutable event logs fight mutable simulation loops, floating-point game engines fight integer accounting ledgers, and stochastic LLMs destroy deterministic replay. Parallel resolves those tensions by assigning each technology a strict architectural boundary:
        </p>

        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Stitched Element</th>
                <th className="p-3.5 font-semibold">Why It Looks Incompatible</th>
                <th className="p-3.5 font-semibold">Concrete Mechanism in Repo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {CHIMERA_PARTS.map((row) => (
                <tr key={row.idea}>
                  <td className="p-3.5 font-medium text-amber whitespace-nowrap">{row.idea}</td>
                  <td className="p-3.5 text-ivory">{row.tension}</td>
                  <td className="p-3.5 text-ivory-dim">{row.mechanism}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="topology"
        title="System topology & inward dependency rule"
        subtitle="One Go API binary, one offline-capable CLI, one Next.js frontend, and one PostgreSQL database."
      >
        <SystemArchDiagram />

        <div className="overflow-x-auto rounded-[8px] border border-hairline bg-surface">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-raised/60 text-xs uppercase tracking-wider text-ivory-dim">
                <th className="p-3.5 font-semibold">Backend Package</th>
                <th className="p-3.5 font-semibold">Responsibility</th>
                <th className="p-3.5 font-semibold">Enforced Architectural Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {PACKAGES.map((p) => (
                <tr key={p.pkg}>
                  <td className="p-3.5 whitespace-nowrap">
                    <InlineCode>{p.pkg}</InlineCode>
                  </td>
                  <td className="p-3.5 text-ivory">{p.role}</td>
                  <td className="p-3.5 text-ivory-dim">{p.constraint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="load-bearing" title="The remove-a-piece test: is anything cosmetic?">
        <p>
          To verify that our Frankenstein stitches are genuinely load-bearing, apply a simple test—remove each subsystem and ask whether the product still works:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-ivory">
          <li>
            <strong>Remove event sourcing:</strong> Rewind and reality forking vanish; past hours cannot be branched without corrupting the original run.
          </li>
          <li>
            <strong>Remove the discrete-event engine:</strong> Orders, supplier lead times, and packing bottlenecks cease to compound—reducing the app to a static slide deck.
          </li>
          <li>
            <strong>Remove the double-entry ledger:</strong> Profit and cash become opaque claims instead of auditable sums over balanced debit/credit lines.
          </li>
          <li>
            <strong>Remove chaos disruptions:</strong> Black Friday becomes steady-state arithmetic with no crisis to diagnose or rewind from.
          </li>
          <li>
            <strong>Remove operations research & validator gates:</strong> There is no zero-network opponent and no deterministic safety boundary around AI proposals.
          </li>
        </ul>

        <Callout tone="sage" title="Transparent Boundary Notes">
          <strong>PixiJS</strong> is the closest layer to presentation—the REST API and CLI still compute identically without it, yet every crate stack, worker, and van count in the diorama is derived strictly from authoritative server frames so operators can <em>see</em> compounding bottlenecks.{" "}
          <strong>The external LLM</strong> is intentionally optional: the entire simulation, replay verifier, and rule-based opponent run with zero network credentials.
        </Callout>
      </DocSection>

      <DocSection id="data-model" title="Event-sourced PostgreSQL schema">
        <p>
          Across Goose migrations <InlineCode>00001</InlineCode> through <InlineCode>00007</InlineCode>, storage separates immutable truth from disposable caches:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-ivory">
          <li>
            <strong>Immutable truth (<InlineCode>worlds</InlineCode>, <InlineCode>branches</InlineCode>, <InlineCode>input_log</InlineCode>, <InlineCode>decision_records</InlineCode>, <InlineCode>duels</InlineCode>):</strong>{" "}
            Database triggers actively reject <InlineCode>UPDATE</InlineCode>, <InlineCode>DELETE</InlineCode>, and <InlineCode>TRUNCATE</InlineCode> on <InlineCode>input_log</InlineCode>, <InlineCode>decision_records</InlineCode>, and <InlineCode>duels</InlineCode>—even by the table owner. On <InlineCode>branches</InlineCode>, the runtime role may update only <InlineCode>head_tick</InlineCode>.
          </li>
          <li>
            <strong>Hash-verified caches (<InlineCode>snapshots</InlineCode>, <InlineCode>tick_summaries</InlineCode>):</strong>{" "}
            Full serialized engine snapshots (including event queue sequence counters and PRNG stream states) accelerate reads. A cached snapshot is trusted only when its stored <InlineCode>state_hash</InlineCode> matches the replayed hash.
          </li>
        </ul>
      </DocSection>

      <DocSection id="security" title="Accountless capability security model">
        <p>
          Parallel requires zero user sign-ups, making judge evaluation instant while still protecting state and external API budgets through three distinct capabilities:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-mono text-xs text-amber">1 · READ CAPABILITY</p>
            <p className="mt-1 font-medium text-ivory">World / Duel UUIDv4</p>
            <p className="mt-1 text-xs text-ivory-dim">
              Sharing a URL grants safe read-only inspection of frames, metrics, diffs, and ledger lines without exposing mutation rights.
            </p>
          </div>
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-mono text-xs text-amber">2 · WRITE CAPABILITY</p>
            <p className="mt-1 font-medium text-ivory">256-Bit Write Token</p>
            <p className="mt-1 text-xs text-ivory-dim">
              Issued once on world creation and stored server-side solely as a SHA-256 hash. Required to advance, submit moves, fork, or inject surprises.
            </p>
          </div>
          <div className="rounded-[8px] border border-hairline bg-surface p-4">
            <p className="font-mono text-xs text-amber">3 · PROVIDER GATE</p>
            <p className="mt-1 font-medium text-ivory">LLM Access Code</p>
            <p className="mt-1 text-xs text-ivory-dim">
              Optional <InlineCode>LLM_ACCESS_CODE</InlineCode> plus per-window, per-world (40), and daily server call/token reservations protect external API spend.
            </p>
          </div>
        </div>
      </DocSection>
    </div>
  );
}
