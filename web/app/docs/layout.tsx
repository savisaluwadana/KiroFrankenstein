import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DocsShell } from "@/features/docs/DocsShell";

export const metadata: Metadata = {
  title: "Documentation · Parallel",
  description:
    "Technical and product documentation for Parallel: walkthrough, Frankenstein architecture, deterministic engine, double-entry ledger, AI fairness, and Kiro spec provenance.",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
