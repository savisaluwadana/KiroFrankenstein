/**
 * Atmospheric Kiroween backdrop for the intro screen: combines the self-hosted
 * autumn-noir warehouse night artwork with subtle drifting mist and firefly/ember
 * motes. Purely decorative (aria-hidden, no simulation data, reduced-motion safe).
 */
const MOTES = [
  { cx: 210, cy: 520, r: 2.2, color: "#e8a33d", delay: "0s" },
  { cx: 340, cy: 460, r: 1.8, color: "#c084fc", delay: "1.2s" },
  { cx: 520, cy: 390, r: 2.0, color: "#a855f7", delay: "2.4s" },
  { cx: 760, cy: 430, r: 2.4, color: "#c084fc", delay: "0.7s" },
  { cx: 920, cy: 360, r: 1.9, color: "#e8a33d", delay: "1.9s" },
  { cx: 1030, cy: 490, r: 2.1, color: "#f5b954", delay: "3.1s" },
] as const;

export function DuskIllustration() {
  return (
    <div aria-hidden className="intro-sky pointer-events-none absolute inset-0 overflow-hidden bg-[#121017]">
      {/* Self-hosted Kiroween night warehouse artwork */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/kiroween-backdrop.jpg"
        alt=""
        decoding="async"
        fetchPriority="high"
        className="h-full w-full object-cover object-center opacity-90 select-none"
      />

      {/* Subtle drifting violet/amber mist and ember motes */}
      <svg
        aria-hidden
        focusable="false"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="kiroween-violet-glow" cx="50%" cy="44%" r="42%">
            <stop offset="0%" stopColor="#9333ea" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#581c87" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#17161a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="kiroween-mist" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0" />
            <stop offset="50%" stopColor="#c084fc" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#e8a33d" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1200" height="700" fill="url(#kiroween-violet-glow)" />

        <g className="intro-drift" style={{ transformBox: "fill-box" }}>
          <ellipse cx="260" cy="510" rx="340" ry="38" fill="url(#kiroween-mist)" />
        </g>

        {MOTES.map((m, idx) => (
          <circle
            key={idx}
            cx={m.cx}
            cy={m.cy}
            r={m.r}
            fill={m.color}
            className="intro-mote"
            style={{ animationDelay: m.delay }}
          />
        ))}
      </svg>

      {/* Readability vignettes: preserve moon, raven, pumpkin & warehouse while keeping center text crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 56% at 50% 44%, rgba(18, 16, 24, 0.72) 0%, rgba(18, 16, 24, 0.42) 62%, rgba(18, 16, 24, 0.78) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
    </div>
  );
}
