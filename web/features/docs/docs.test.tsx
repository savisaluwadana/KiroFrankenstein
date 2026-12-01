// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { DISCLAIMER_FULL } from "@/lib/glossary";
import { DOC_CHAPTERS, findDocChapterIndex } from "./docsNav";
import { DocsShell } from "./DocsShell";
import DocsOverviewPage from "@/app/docs/page";
import DocsArchitecturePage from "@/app/docs/architecture/page";
import DocsEngineAndLedgerPage from "@/app/docs/engine-and-ledger/page";
import DocsFairnessAndKiroPage from "@/app/docs/fairness-and-kiro/page";

let mockPathname = "/docs";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
  mockPathname = "/docs";
});

describe("documentation portal", () => {
  it("resolves chapter indices cleanly with or without trailing slashes", () => {
    expect(findDocChapterIndex("/docs")).toBe(0);
    expect(findDocChapterIndex("/docs/architecture/")).toBe(1);
    expect(findDocChapterIndex("/docs/engine-and-ledger")).toBe(2);
    expect(findDocChapterIndex("/docs/fairness-and-kiro")).toBe(3);
  });

  const pages = [
    { href: "/docs", Component: DocsOverviewPage },
    { href: "/docs/architecture", Component: DocsArchitecturePage },
    { href: "/docs/engine-and-ledger", Component: DocsEngineAndLedgerPage },
    { href: "/docs/fairness-and-kiro", Component: DocsFairnessAndKiroPage },
  ] as const;

  for (const { href, Component } of pages) {
    it(`renders ${href} with matching on-page section anchors and the synthetic disclaimer`, () => {
      mockPathname = href;
      const chapter = DOC_CHAPTERS.find((c) => c.href === href);
      if (chapter === undefined) throw new Error(`missing chapter for ${href}`);

      const { container } = render(
        <DocsShell>
          <Component />
        </DocsShell>,
      );

      expect(screen.getByTestId("docs-disclaimer").textContent).toBe(DISCLAIMER_FULL);
      for (const sec of chapter.sections) {
        expect(container.querySelector(`#${sec.id}`), `missing #${sec.id} on ${href}`).not.toBeNull();
      }
    });
  }
});
