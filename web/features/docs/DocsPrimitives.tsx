import type { ReactNode } from "react";

export function DocHeader({
  eyebrow,
  title,
  lead,
  badges,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  badges?: readonly string[];
}) {
  return (
    <header className="border-b border-hairline pb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber">{eyebrow}</p>
      <h1 className="mt-2 bg-gradient-to-r from-[#f5f0ff] via-[#e9d5ff] to-[#c084fc] bg-clip-text font-display text-3xl font-semibold leading-[1.15] text-transparent sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-dim sm:text-lg">{lead}</p>
      {badges !== undefined && badges.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {badges.map((b) => (
            <span
              key={b}
              className="inline-flex items-center rounded-[6px] border border-edge/60 bg-surface px-2.5 py-1 font-mono text-xs text-ivory-dim"
            >
              {b}
            </span>
          ))}
        </div>
      ) : null}
    </header>
  );
}

export function DocSection({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 pt-10">
      <h2 className="font-display text-2xl font-semibold leading-[1.2] text-ivory sm:text-3xl">{title}</h2>
      {subtitle !== undefined ? <p className="mt-2 text-sm text-ivory-dim">{subtitle}</p> : null}
      <div className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed text-ivory">{children}</div>
    </section>
  );
}

export function Callout({
  tone = "amber",
  title,
  children,
}: {
  tone?: "amber" | "sage" | "clay";
  title: string;
  children: ReactNode;
}) {
  const border =
    tone === "sage"
      ? "border-l-sage bg-surface"
      : tone === "clay"
        ? "border-l-clay bg-surface"
        : "border-l-amber bg-raised/75 shadow-[0_0_24px_rgba(192,132,252,0.1)]";
  const headingColor = tone === "sage" ? "text-sage" : tone === "clay" ? "text-clay" : "text-amber";

  return (
    <aside className={`rounded-r-[10px] border border-hairline border-l-4 p-4 sm:p-5 ${border}`}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${headingColor}`}>{title}</p>
      <div className="mt-1.5 text-sm leading-relaxed text-ivory">{children}</div>
    </aside>
  );
}

export function StatGrid({
  items,
}: {
  items: readonly { value: string; label: string; detail?: string }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-[10px] border border-hairline bg-surface p-4">
          <p className="font-display text-2xl font-semibold text-amber sm:text-3xl">{item.value}</p>
          <p className="mt-1 text-sm font-medium text-ivory">{item.label}</p>
          {item.detail !== undefined ? <p className="mt-1 text-xs text-ivory-dim">{item.detail}</p> : null}
        </div>
      ))}
    </div>
  );
}

export function CodeBlock({ label, children }: { label?: string; children: string }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-hairline bg-surface">
      {label !== undefined ? (
        <div className="border-b border-hairline bg-raised/70 px-4 py-2 font-mono text-xs text-ivory-dim">{label}</div>
      ) : null}
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ivory">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[5px] border border-hairline bg-surface px-1.5 py-0.5 font-mono text-[0.8125rem] text-ivory">
      {children}
    </code>
  );
}

/** Kiroween Nocturnal Amethyst SVG: Modular monolith & inward dependency boundary. */
export function SystemArchDiagram() {
  return (
    <figure className="overflow-hidden rounded-[10px] border border-hairline bg-surface p-4 sm:p-5">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 280"
          role="img"
          aria-label="Parallel modular monolith architecture diagram"
          className="h-auto min-w-[620px] w-full"
        >
          <defs>
            <marker id="arrow-ivory" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#BDB2D6" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C084FC" />
            </marker>
          </defs>

          {/* Browser box */}
          <rect x="16" y="24" width="176" height="156" rx="6" fill="#241D35" stroke="#6F5B99" />
          <text x="30" y="48" fill="#C084FC" fontSize="11" fontWeight="600">BROWSER (PRESENTATION)</text>
          <rect x="30" y="62" width="148" height="44" rx="4" fill="#1A1526" stroke="#3D3158" />
          <text x="42" y="81" fill="#F5F0FF" fontSize="12" fontWeight="600">Next.js 16 + Zustand</text>
          <text x="42" y="97" fill="#BDB2D6" fontSize="10">HUD, Ledger, Diff, Duel UI</text>
          <rect x="30" y="118" width="148" height="46" rx="4" fill="#1A1526" stroke="#3D3158" />
          <text x="42" y="138" fill="#F5F0FF" fontSize="12" fontWeight="600">PixiJS 8 Scene</text>
          <text x="42" y="154" fill="#BDB2D6" fontSize="10">Authoritative server frames</text>

          {/* Go server box */}
          <rect x="248" y="24" width="312" height="232" rx="6" fill="#241D35" stroke="#C084FC" />
          <text x="264" y="48" fill="#C084FC" fontSize="11" fontWeight="600">PARALLEL-API (GO MODULAR MONOLITH)</text>

          <rect x="264" y="62" width="128" height="52" rx="4" fill="#1A1526" stroke="#3D3158" />
          <text x="276" y="83" fill="#F5F0FF" fontSize="12" fontWeight="600">httpapi (Chi)</text>
          <text x="276" y="100" fill="#BDB2D6" fontSize="10">REST /api/v1 + SSE</text>

          <rect x="412" y="62" width="132" height="52" rx="4" fill="#1A1526" stroke="#3D3158" />
          <text x="424" y="83" fill="#F5F0FF" fontSize="12" fontWeight="600">internal/app</text>
          <text x="424" y="100" fill="#BDB2D6" fontSize="10">Forks, Duels, Budgets</text>

          <rect x="264" y="142" width="142" height="96" rx="4" fill="#110E18" stroke="#86EFAC" />
          <text x="276" y="163" fill="#86EFAC" fontSize="12" fontWeight="600">internal/sim (PURE)</text>
          <text x="276" y="181" fill="#F5F0FF" fontSize="10">• Integer cents &amp; bps</text>
          <text x="276" y="197" fill="#F5F0FF" fontSize="10">• SplitMix64 streams</text>
          <text x="276" y="213" fill="#F5F0FF" fontSize="10">• 10-account ledger</text>
          <text x="276" y="229" fill="#BDB2D6" fontSize="10">• SHA-256 tick hash</text>

          <rect x="420" y="142" width="124" height="96" rx="4" fill="#1A1526" stroke="#3D3158" />
          <text x="432" y="163" fill="#F5F0FF" fontSize="12" fontWeight="600">internal/policy</text>
          <text x="432" y="181" fill="#BDB2D6" fontSize="10">• Rule-based OR</text>
          <text x="432" y="197" fill="#BDB2D6" fontSize="10">• LLM JSON adapter</text>
          <text x="432" y="213" fill="#C084FC" fontSize="10">Proposals only</text>

          {/* External & CLI */}
          <rect x="608" y="34" width="136" height="68" rx="6" fill="#1A1526" stroke="#6F5B99" />
          <text x="620" y="57" fill="#F5F0FF" fontSize="12" fontWeight="600">PostgreSQL 16</text>
          <text x="620" y="74" fill="#BDB2D6" fontSize="10">Append-only input_log</text>
          <text x="620" y="89" fill="#BDB2D6" fontSize="10">+ hash-checked caches</text>

          <rect x="608" y="128" width="136" height="68" rx="6" fill="#1A1526" stroke="#3D3158" strokeDasharray="4 3" />
          <text x="620" y="151" fill="#F5F0FF" fontSize="12" fontWeight="600">LLM Provider</text>
          <text x="620" y="168" fill="#BDB2D6" fontSize="10">Optional OpenRouter</text>
          <text x="620" y="183" fill="#BDB2D6" fontSize="10">Server-side only</text>

          <rect x="16" y="200" width="176" height="56" rx="6" fill="#1A1526" stroke="#3D3158" />
          <text x="30" y="223" fill="#F5F0FF" fontSize="12" fontWeight="600">parallel-sim CLI</text>
          <text x="30" y="240" fill="#BDB2D6" fontSize="10">verify · ensemble · calibrate</text>

          {/* Connectors */}
          <line x1="192" y1="88" x2="260" y2="88" stroke="#C084FC" strokeWidth="1.5" markerEnd="url(#arrow-amber)" />
          <text x="200" y="80" fill="#BDB2D6" fontSize="9">JSON / SSE</text>
          <line x1="392" y1="88" x2="408" y2="88" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-ivory)" />
          <line x1="450" y1="114" x2="365" y2="139" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-ivory)" />
          <line x1="482" y1="114" x2="482" y2="139" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-ivory)" />
          <line x1="544" y1="78" x2="604" y2="70" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-ivory)" />
          <line x1="544" y1="176" x2="604" y2="166" stroke="#C084FC" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#arrow-amber)" />
          <line x1="192" y1="224" x2="260" y2="204" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-ivory)" />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-ivory-dim">
        Dependencies point strictly inward toward <span className="font-mono text-ivory">internal/sim</span>, enforced by{" "}
        <span className="font-mono text-ivory">internal/archtest</span>. The browser never computes simulation results.
      </figcaption>
    </figure>
  );
}

/** Kiroween Nocturnal Amethyst SVG: Event-sourced trunk & forked reality sharing history up to forkTick. */
export function ForkTopologyDiagram() {
  return (
    <figure className="overflow-hidden rounded-[10px] border border-hairline bg-surface p-4 sm:p-5">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 720 190"
          role="img"
          aria-label="Reality branching timeline showing shared history up to hour 40 and independent divergence afterward"
          className="h-auto min-w-[560px] w-full"
        >
          {/* Shared prefix highlight */}
          <rect x="28" y="22" width="268" height="140" rx="6" fill="#241D35" stroke="#3D3158" />
          <text x="42" y="42" fill="#BDB2D6" fontSize="10" fontWeight="600">SHARED IMMUTABLE HISTORY (HOURS 0..40)</text>

          {/* Trunk line (Moonlight ivory solid) */}
          <line x1="68" y1="78" x2="640" y2="78" stroke="#F5F0FF" strokeWidth="2.5" />
          <circle cx="68" cy="78" r="7" fill="#110E18" stroke="#F5F0FF" strokeWidth="2.5" />
          <circle cx="264" cy="78" r="8" fill="#C084FC" stroke="#F5F0FF" strokeWidth="2" />
          <circle cx="640" cy="78" r="7" fill="#F5F0FF" />

          <text x="52" y="102" fill="#F5F0FF" fontSize="11" fontWeight="600">Hour 0</text>
          <text x="228" y="60" fill="#C084FC" fontSize="11" fontWeight="600">Fork @ Hour 40</text>
          <text x="430" y="66" fill="#F5F0FF" fontSize="11" fontWeight="600">Original path (solid moonlight)</text>
          <text x="580" y="102" fill="#BDB2D6" fontSize="10">Hash A_120</text>

          {/* Fork curve + child lane (Amethyst dashed) */}
          <path d="M 264 78 C 305 78, 310 136, 356 136 L 640 136" fill="none" stroke="#C084FC" strokeWidth="2.5" strokeDasharray="7 5" />
          <circle cx="356" cy="136" r="6" fill="#C084FC" />
          <circle cx="640" cy="136" r="7" fill="#C084FC" />

          <text x="336" y="158" fill="#D8B4FE" fontSize="10">Child reads parent inputs ≤ 40; own inputs ≥ 41</text>
          <text x="430" y="124" fill="#C084FC" fontSize="11" fontWeight="600">Alternative future (dashed amethyst)</text>
          <text x="580" y="158" fill="#C084FC" fontSize="10">Hash B_120</text>
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-ivory-dim">
        At the fork point (INV-5), child and parent produce the exact same SHA-256 state hash. Later commands in either branch never alter the other (INV-4).
      </figcaption>
    </figure>
  );
}

/** Kiroween Nocturnal Amethyst SVG: AI proposal, fallback, and deterministic validator gate. */
export function AiValidationDiagram() {
  return (
    <figure className="overflow-hidden rounded-[10px] border border-hairline bg-surface p-4 sm:p-5">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 195"
          role="img"
          aria-label="AI manager proposal and deterministic validator pipeline"
          className="h-auto min-w-[620px] w-full"
        >
          <defs>
            <marker id="arrow-pipe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#BDB2D6" />
            </marker>
            <marker id="arrow-fallback" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#F47265" />
            </marker>
          </defs>

          <rect x="14" y="64" width="126" height="66" rx="5" fill="#241D35" stroke="#6F5B99" />
          <text x="26" y="90" fill="#F5F0FF" fontSize="12" fontWeight="600">Observation</text>
          <text x="26" y="108" fill="#BDB2D6" fontSize="10">Same fields as human</text>

          <rect x="176" y="20" width="166" height="64" rx="5" fill="#241D35" stroke="#3D3158" />
          <text x="188" y="44" fill="#F5F0FF" fontSize="12" fontWeight="600">LLM Adapter (Optional)</text>
          <text x="188" y="61" fill="#BDB2D6" fontSize="10">Strict JSON, unlocked</text>
          <text x="188" y="75" fill="#BDB2D6" fontSize="9">Single-flight + token cap</text>

          <rect x="176" y="112" width="166" height="64" rx="5" fill="#241D35" stroke="#86EFAC" />
          <text x="188" y="136" fill="#86EFAC" fontSize="12" fontWeight="600">Rule-Based OR Policy</text>
          <text x="188" y="153" fill="#F5F0FF" fontSize="10">Reorder &amp; capacity rules</text>
          <text x="188" y="167" fill="#BDB2D6" fontSize="9">Zero network, pure Go</text>

          <rect x="386" y="64" width="168" height="66" rx="5" fill="#110E18" stroke="#C084FC" />
          <text x="398" y="88" fill="#C084FC" fontSize="12" fontWeight="600">sim.Validate Gate</text>
          <text x="398" y="105" fill="#F5F0FF" fontSize="10">5-move budget, cash,</text>
          <text x="398" y="119" fill="#F5F0FF" fontSize="10">price &amp; supplier rules</text>

          <rect x="590" y="64" width="154" height="66" rx="5" fill="#241D35" stroke="#86EFAC" />
          <text x="602" y="88" fill="#86EFAC" fontSize="12" fontWeight="600">Append-Only Log</text>
          <text x="602" y="105" fill="#F5F0FF" fontSize="10">Provenance recorded;</text>
          <text x="602" y="119" fill="#BDB2D6" fontSize="10">replay never calls LLM</text>

          <line x1="140" y1="84" x2="172" y2="54" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-pipe)" />
          <line x1="140" y1="110" x2="172" y2="140" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-pipe)" />
          <line x1="259" y1="84" x2="259" y2="108" stroke="#F47265" strokeWidth="1.5" strokeDasharray="3 3" markerEnd="url(#arrow-fallback)" />
          <text x="266" y="100" fill="#F47265" fontSize="9">timeout / schema / budget fallback</text>
          <line x1="342" y1="54" x2="382" y2="84" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-pipe)" />
          <line x1="342" y1="144" x2="382" y2="112" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-pipe)" />
          <line x1="554" y1="97" x2="586" y2="97" stroke="#BDB2D6" strokeWidth="1.5" markerEnd="url(#arrow-pipe)" />
        </svg>
      </div>
      <figcaption className="mt-3 text-xs text-ivory-dim">
        AI managers never touch simulation state directly. Accepted commands are written to <span className="font-mono text-ivory">input_log</span> so deterministic replay never calls an external model (INV-13, INV-14).
      </figcaption>
    </figure>
  );
}
