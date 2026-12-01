"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { DISCLAIMER_FULL } from "@/lib/glossary";
import { DOC_CHAPTERS, findDocChapterIndex } from "./docsNav";

export function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/docs";
  const activeIdx = findDocChapterIndex(pathname);
  const active = DOC_CHAPTERS[activeIdx] ?? DOC_CHAPTERS[0];
  const prev = activeIdx > 0 ? DOC_CHAPTERS[activeIdx - 1] : undefined;
  const next = activeIdx < DOC_CHAPTERS.length - 1 ? DOC_CHAPTERS[activeIdx + 1] : undefined;

  return (
    <div className="min-h-screen bg-ink font-sans text-ivory">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="font-display text-xl font-semibold text-ivory hover:text-amber-hot">
              Parallel
            </Link>
            <span aria-hidden className="text-hairline">
              /
            </span>
            <Link
              href="/docs"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-amber hover:text-amber-hot"
            >
              <BookOpen aria-hidden size={15} strokeWidth={1.75} />
              Documentation
            </Link>
          </div>

          <nav aria-label="Application shortcuts" className="flex flex-wrap items-center gap-2">
            <Link
              href="/setup"
              className="inline-flex min-h-11 items-center rounded-[6px] border border-edge/70 bg-surface px-3.5 text-sm font-medium text-ivory-dim transition-colors hover:border-amber hover:text-ivory"
            >
              Customize business
            </Link>
            <Link
              href="/briefing"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[6px] bg-amber px-4 text-sm font-semibold text-ink shadow-[0_0_20px_rgba(192,132,252,0.32)] transition-all duration-200 ease-out hover:bg-amber-hot"
            >
              Begin shift
              <ArrowRight aria-hidden size={15} strokeWidth={2} />
            </Link>
          </nav>
        </div>

        {/* Mobile / tablet chapter bar */}
        <nav
          aria-label="Documentation chapters (mobile)"
          className="flex gap-1.5 overflow-x-auto border-t border-hairline bg-surface px-4 py-2 lg:hidden"
        >
          {DOC_CHAPTERS.map((chapter, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <Link
                key={chapter.href}
                href={chapter.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[4px] border px-3 text-xs font-medium whitespace-nowrap ${
                  isCurrent
                    ? "border-amber bg-raised text-amber"
                    : "border-hairline bg-ink text-ivory-dim hover:text-ivory"
                }`}
              >
                <span className="font-mono opacity-75">{chapter.number}</span>
                <span>{chapter.shortTitle}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Three-column editorial body */}
      <div className="mx-auto flex max-w-[1360px] gap-10 px-4 py-8 sm:px-8 lg:py-12">
        {/* Left chapter sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24 space-y-6">
            <nav aria-label="Documentation chapters" className="space-y-1.5">
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.12em] text-ivory-dim">Chapters</p>
              {DOC_CHAPTERS.map((chapter, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <Link
                    key={chapter.href}
                    href={chapter.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`block rounded-[8px] border p-3 transition-colors ${
                      isCurrent
                        ? "border-amber bg-raised text-ivory"
                        : "border-transparent text-ivory-dim hover:border-hairline hover:bg-surface hover:text-ivory"
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className={`font-mono text-xs ${isCurrent ? "text-amber" : "text-ivory-dim"}`}>
                        {chapter.number}
                      </span>
                      <span className={`text-sm font-medium ${isCurrent ? "text-amber" : "text-ivory"}`}>
                        {chapter.shortTitle}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="rounded-[10px] border border-hairline bg-surface p-4 text-xs text-ivory-dim">
              <p className="font-semibold uppercase tracking-wider text-ivory">System Snapshot</p>
              <dl className="mt-2.5 space-y-2">
                <div className="flex justify-between gap-2">
                  <dt>Author</dt>
                  <dd className="font-medium text-ivory">Savi Saluwadana</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Category</dt>
                  <dd className="font-medium text-amber">Frankenstein</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Engine version</dt>
                  <dd className="font-mono text-ivory">v2 (int64)</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Horizon</dt>
                  <dd className="text-ivory">120 hours (5 days)</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Ledger accounts</dt>
                  <dd className="text-ivory">10 double-entry</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Invariants</dt>
                  <dd className="text-sage">19 enforced</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>

        {/* Main article */}
        <main className="min-w-0 max-w-3xl flex-1">
          <article>{children}</article>

          {/* Prev / Next pagination */}
          <nav
            aria-label="Chapter pagination"
            className="mt-14 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
          >
            {prev !== undefined ? (
              <Link
                href={prev.href}
                className="group flex flex-col justify-between rounded-[8px] border border-hairline bg-surface p-4 transition-colors hover:border-amber"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-ivory-dim group-hover:text-amber">
                  <ArrowLeft aria-hidden size={14} />
                  Previous · {prev.number}
                </span>
                <span className="mt-1.5 font-display text-lg font-medium text-ivory">{prev.shortTitle}</span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next !== undefined ? (
              <Link
                href={next.href}
                className="group flex flex-col justify-between rounded-[8px] border border-hairline bg-surface p-4 text-right transition-colors hover:border-amber"
              >
                <span className="inline-flex items-center justify-end gap-1.5 text-xs text-ivory-dim group-hover:text-amber">
                  Next · {next.number}
                  <ArrowRight aria-hidden size={14} />
                </span>
                <span className="mt-1.5 font-display text-lg font-medium text-ivory">{next.shortTitle}</span>
              </Link>
            ) : (
              <Link
                href="/briefing"
                className="group flex flex-col justify-between rounded-[8px] border border-amber/60 bg-raised p-4 text-right transition-colors hover:border-amber"
              >
                <span className="inline-flex items-center justify-end gap-1.5 text-xs text-amber">
                  Ready to play
                  <ArrowRight aria-hidden size={14} />
                </span>
                <span className="mt-1.5 font-display text-lg font-medium text-ivory">Start Black Friday Meltdown</span>
              </Link>
            )}
          </nav>

          <div className="mt-10 space-y-2 border-t border-hairline pt-6 text-xs text-ivory-dim">
            <p data-testid="docs-disclaimer">{DISCLAIMER_FULL}</p>
            <p>
              Designed, architected &amp; built by <strong className="font-medium text-ivory">Savi Saluwadana</strong> for Kiroween 2026 (Frankenstein). © 2026 Savi Saluwadana · Licensed under MIT (attribution required).
            </p>
          </div>
        </main>

        {/* Right on-this-page rail */}
        <aside className="hidden w-52 shrink-0 xl:block">
          <div className="sticky top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory-dim">On this page</p>
            <ul className="mt-3 space-y-2 border-l border-hairline pl-3 text-xs">
              {active.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="block py-0.5 text-ivory-dim transition-colors hover:text-amber">
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
