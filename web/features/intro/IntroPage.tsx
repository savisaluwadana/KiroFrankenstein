"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, GitFork, ShieldCheck, Sparkles } from "lucide-react";
import { DISCLAIMER_SHORT } from "@/lib/glossary";
import { DuskIllustration } from "./DuskIllustration";

type PreviewOutcome = "a" | "b";

export function IntroPage() {
  const router = useRouter();
  const [selectedOutcome, setSelectedOutcome] = useState<PreviewOutcome>("a");

  // Esc skips the intro.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push("/briefing");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  return (
    <main className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-ink text-ivory">
      <DuskIllustration />

      {/* Top utility bar */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-6 pt-5 sm:px-12">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber/45 bg-ink/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#e9d5ff] shadow-[0_0_24px_rgba(192,132,252,0.24)] backdrop-blur-md">
            <Sparkles aria-hidden size={13} className="text-amber" />
            <span>Kiroween 2026 · Frankenstein Edition</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ink/75 px-3 py-1.5 text-xs text-ivory-dim backdrop-blur-md">
            <ShieldCheck aria-hidden size={13} className="text-amber" />
            <span>
              By <strong className="font-medium text-ivory">Savi Saluwadana</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/docs"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[6px] border border-edge/80 bg-ink/80 px-3.5 text-sm font-medium text-ivory-dim backdrop-blur-sm transition-all hover:border-amber hover:bg-raised hover:text-ivory"
          >
            <BookOpen aria-hidden size={15} strokeWidth={1.75} />
            Docs
          </Link>
          <Link
            href="/briefing"
            className="inline-flex min-h-11 items-center rounded-[6px] border border-edge/80 bg-ink/80 px-4 text-sm font-medium text-ivory backdrop-blur-sm transition-all hover:border-amber hover:bg-raised hover:text-amber-hot"
          >
            Skip
          </Link>
        </div>
      </header>

      {/* Centerpiece hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-10 text-center sm:px-12">
        <h1
          className="intro-title bg-gradient-to-r from-[#f5f0ff] via-[#e9d5ff] to-[#c084fc] bg-clip-text font-display text-5xl font-semibold uppercase tracking-[0.24em] text-transparent drop-shadow-[0_4px_30px_rgba(192,132,252,0.34)] sm:text-7xl sm:tracking-[0.28em]"
        >
          Parallel
        </h1>

        <p className="intro-title mt-4 font-display text-xl font-medium text-ivory sm:text-2xl">
          Reality has no undo button. We built one.
        </p>

        <p className="intro-premise mt-3 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
          Run a warehouse through Black Friday week — what if you could rewind a system, change a decision, and explore a different outcome?
        </p>

        {/* Glowing Kiroween amethyst horizon beam */}
        <div
          aria-hidden
          className="intro-premise my-6 h-[2px] w-48 rounded-full bg-gradient-to-r from-transparent via-amber to-transparent shadow-[0_0_18px_2px_rgba(192,132,252,0.8)]"
        />

        {/* Primary & secondary CTAs */}
        <div className="intro-cta flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/briefing"
            className="inline-flex min-h-12 items-center gap-2 rounded-[6px] bg-amber px-7 text-base font-semibold text-ink shadow-[0_0_28px_rgba(192,132,252,0.42)] transition-all duration-200 ease-out hover:bg-amber-hot hover:shadow-[0_0_36px_rgba(216,180,254,0.6)] active:scale-[0.99]"
          >
            Begin your shift
            <ArrowRight aria-hidden size={18} strokeWidth={2} />
          </Link>
          <Link
            href="/docs"
            className="inline-flex min-h-12 items-center gap-2 rounded-[6px] border border-edge bg-surface/85 px-5 text-base font-medium text-ivory backdrop-blur-md transition-all duration-200 ease-out hover:border-amber hover:bg-raised hover:text-amber-hot active:scale-[0.99]"
          >
            <BookOpen aria-hidden size={17} strokeWidth={1.75} />
            Documentation
          </Link>
        </div>

        {/* Interactive reality-fork schematic card */}
        <section
          aria-label="Interactive reality fork preview"
          className="intro-cta mt-8 w-full max-w-xl rounded-[10px] border border-amber/35 bg-ink/85 p-4 text-left shadow-[0_16px_48px_rgba(0,0,0,0.68)] backdrop-blur-md sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-wider text-amber-hot">
              <GitFork aria-hidden size={13} />
              Stitched Counterfactual Branching
            </span>
            <span className="text-ivory-dim">Click an outcome to preview</span>
          </div>

          <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_auto_1.25fr]">
            {/* Origin state */}
            <div className="rounded-[6px] border border-edge/70 bg-surface/90 px-3 py-2.5 text-center">
              <p className="text-[11px] uppercase tracking-wider text-ivory-dim">Shared History</p>
              <p className="mt-0.5 font-display text-sm font-medium text-ivory">Friday · 4:00 PM</p>
            </div>

            {/* Fork connector SVG */}
            <svg aria-hidden viewBox="0 0 84 68" className="mx-auto hidden h-16 w-20 sm:block">
              <line x1="0" y1="34" x2="26" y2="34" stroke="#BDB2D6" strokeWidth="1.75" />
              <circle cx="29" cy="34" r="4.5" fill="#110E18" stroke="#C084FC" strokeWidth="2" />
              <path
                d="M 34 34 C 50 34, 52 14, 82 14"
                fill="none"
                stroke={selectedOutcome === "a" ? "#C084FC" : "#3D3158"}
                strokeWidth={selectedOutcome === "a" ? "2.25" : "1.5"}
              />
              <path
                d="M 34 34 C 50 34, 52 54, 82 54"
                fill="none"
                stroke={selectedOutcome === "b" ? "#F59E0B" : "#3D3158"}
                strokeWidth={selectedOutcome === "b" ? "2.25" : "1.5"}
                strokeDasharray="5 3"
              />
            </svg>

            {/* Outcome A / Outcome B selector */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                aria-pressed={selectedOutcome === "a"}
                onClick={() => setSelectedOutcome("a")}
                className={`flex min-h-11 items-center justify-between rounded-[6px] border px-3.5 py-2 text-left text-xs transition-all ${
                  selectedOutcome === "a"
                    ? "border-amber bg-raised text-ivory shadow-[0_0_18px_rgba(192,132,252,0.28)]"
                    : "border-hairline bg-surface/70 text-ivory-dim hover:border-edge hover:text-ivory"
                }`}
              >
                <span className="font-medium">Outcome A · Rewind &amp; Backup Order</span>
                <span className="rounded-full bg-amber/20 px-2 py-0.5 text-[10px] text-amber-hot">Forked</span>
              </button>

              <button
                type="button"
                aria-pressed={selectedOutcome === "b"}
                onClick={() => setSelectedOutcome("b")}
                className={`flex min-h-11 items-center justify-between rounded-[6px] border px-3.5 py-2 text-left text-xs transition-all ${
                  selectedOutcome === "b"
                    ? "border-[#f59e0b] bg-[#2a1f16]/85 text-ivory shadow-[0_0_18px_rgba(245,158,11,0.22)]"
                    : "border-hairline bg-surface/70 text-ivory-dim hover:border-edge hover:text-ivory"
                }`}
              >
                <span className="font-medium">Outcome B · Unchanged Shift</span>
                <span className="rounded-full bg-[#f59e0b]/20 px-2 py-0.5 text-[10px] text-[#fbbf24]">Original</span>
              </button>
            </div>
          </div>

          <p className="mt-3 border-t border-hairline/80 pt-2.5 text-xs text-ivory-dim">
            {selectedOutcome === "a"
              ? "Outcome A branches cleanly from Friday 4:00 PM: backup stock and temporary packers alter future hours while leaving Outcome B intact."
              : "Outcome B preserves the untouched trunk timeline so you can compare both realities side by side or duel an AI manager."}
          </p>
        </section>
      </div>

      {/* Footer with disclaimer and explicit author attribution */}
      <footer className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/60 bg-ink/90 px-6 py-3 text-xs text-ivory-dim backdrop-blur-sm sm:px-12">
        <span data-testid="disclaimer">{DISCLAIMER_SHORT}</span>
        <span>
          Designed &amp; Engineered by <strong className="font-medium text-ivory">Savi Saluwadana</strong> · © 2026 MIT License (attribution required)
        </span>
      </footer>
    </main>
  );
}
