"use client";

import { useEffect } from "react";
import { Wrench } from "lucide-react";
import { hydrateUiStore, useUiStore } from "@/stores/ui";

/** Header toggle for Engineering Mode. Hydrates the persisted preference on mount. */
export function EngineeringToggle() {
  const engineering = useUiStore((s) => s.engineering);
  const toggle = useUiStore((s) => s.toggleEngineering);
  useEffect(() => {
    hydrateUiStore();
  }, []);
  return (
    <button
      type="button"
      aria-pressed={engineering}
      onClick={toggle}
      title="Engineering Mode shows raw technical detail"
      className={`inline-flex min-h-11 items-center gap-2 rounded-[6px] border px-3.5 text-sm font-medium transition-all ${
        engineering
          ? "border-amber bg-amber/15 text-amber shadow-[0_0_16px_rgba(192,132,252,0.22)]"
          : "border-edge bg-surface/80 text-ivory-dim hover:border-amber/70 hover:text-ivory"
      }`}
    >
      <Wrench aria-hidden size={16} strokeWidth={1.75} />
      Engineering Mode
    </button>
  );
}
