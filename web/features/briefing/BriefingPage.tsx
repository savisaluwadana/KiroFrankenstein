"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createDemo } from "@/lib/api/client";
import { DISCLAIMER_FULL } from "@/lib/glossary";
import { saveDemoPlan } from "@/features/studio/demoPlanStorage";
import { ChallengeAi } from "@/features/duel/ChallengeAi";

export function BriefingPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function quickStart() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const demo = await createDemo();
      saveDemoPlan(demo.world.id, demo.plan);
      router.push(`/worlds/${encodeURIComponent(demo.world.id)}?branch=${encodeURIComponent(demo.rootBranch.id)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start. Please try again.");
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">
      <article className="rounded-[12px] border border-hairline bg-raised/95 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber">Your business · Kiroween Edition</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.15]">Black Friday Meltdown</h1>
        <p className="mt-4 text-lg">
          You run a small online electronics store and its one warehouse. You sell headphones, chargers, speakers and
          watch bands. Customers expect their orders to ship within a day or two.
        </p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <section>
            <h2 className="font-display text-xl">Your goal</h2>
            <p className="mt-2">
              Get through five days of Black Friday sales, Thursday to Monday, with the best profit you can, without
              letting customers down.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl">What good looks like</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>You finish the week with more profit than you started with.</li>
              <li>Most orders are delivered on time.</li>
              <li>Few orders are left waiting.</li>
            </ul>
          </section>
        </div>

        <p className="mt-8 border-l-2 border-amber pl-4 font-display text-lg">
          Black Friday week brings surprises. You will not know ahead of time what they are.
        </p>

        <section className="mt-8">
          <h2 className="font-display text-xl">You can</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Watch the warehouse work, hour by hour</li>
            <li>Order more products from your suppliers and change prices</li>
            <li>Rewind and explore another future from any hour</li>
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => void quickStart()}
            disabled={busy}
            className="min-h-12 rounded-[6px] bg-amber px-7 text-base font-semibold text-ink shadow-[0_0_24px_rgba(192,132,252,0.34)] transition-all duration-200 ease-out hover:bg-amber-hot active:scale-[0.99] disabled:opacity-60"
          >
            {busy ? "Starting…" : "Start Black Friday demo"}
          </button>
        </div>
        {error !== null ? (
          <p role="alert" className="mt-4 text-clay">
            {error}
          </p>
        ) : null}

        <ChallengeAi />

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/setup" className="inline-flex min-h-11 items-center text-ivory-dim underline hover:text-amber-hot">
            Customize the business
          </Link>
          <Link href="/docs" className="inline-flex min-h-11 items-center text-ivory-dim underline hover:text-amber-hot">
            Read the documentation
          </Link>
        </div>

        <p className="mt-8 text-sm text-ivory-dim" data-testid="disclaimer">
          {DISCLAIMER_FULL}
        </p>
        <p className="mt-3 border-t border-hairline/70 pt-3 text-xs text-ivory-dim">
          Created by <strong className="font-medium text-ivory">Savi Saluwadana</strong> · © 2026 MIT License
        </p>
      </article>
    </main>
  );
}
