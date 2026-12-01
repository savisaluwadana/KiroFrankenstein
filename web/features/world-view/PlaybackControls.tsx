"use client";

/**
 * Playback controls. Playback is presentation only: these buttons pace the
 * display of authoritative frames through the playback store and never change
 * what the engine computes. Key bindings are installed once by the page through
 * `usePlaybackKeybindings`.
 */
import { useEffect } from "react";
import { ArrowDown, FastForward, Pause, Play, StepBack, StepForward, TriangleAlert } from "lucide-react";
import { InfoPopover } from "@/features/studio/InfoPopover";
import { MarkerLegend } from "@/features/timeline/markerStyle";
import { usePlaybackStore, type AutoPauseMode, type PlaybackPauseReason, type PlaybackSpeed } from "@/stores/playback";

/** Plain speed names. Pace is unchanged: 2, 8 and 32 hours per second. */
export const SPEEDS: readonly { speed: PlaybackSpeed; label: string; hint: string }[] = [
  { speed: 1, label: "Calm", hint: "about 2 hours per second" },
  { speed: 4, label: "Quick", hint: "about 8 hours per second" },
  { speed: 16, label: "Fast", hint: "about 32 hours per second" },
];

export const KEY_HINTS: readonly { keys: string; action: string }[] = [
  { keys: "Space", action: "Play or pause" },
  { keys: "← →", action: "Previous or next hour" },
  { keys: "Shift + ← →", action: "Previous or next decision moment" },
  { keys: "Shift + D", action: "Skip to the next surprise" },
  { keys: "F", action: "Jump to Explore another future" },
];

const PAUSE_TEXT: Record<PlaybackPauseReason, string> = {
  user: "Paused",
  decision_window: "Paused for your move",
  disruption_onset: "Paused: something just happened",
  horizon: "Reached the end of the week",
  error: "Paused after a problem",
};

const stepBtn =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[6px] border border-edge/70 bg-surface px-3.5 text-sm font-medium text-ivory transition-all duration-150 ease-out hover:border-amber hover:bg-raised active:scale-[0.98] disabled:opacity-40 motion-reduce:transition-none";

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function isActivatable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "BUTTON" || tag === "A" || tag === "SUMMARY";
}

/** Installs Space, Left/Right, Shift+Left/Right and Shift+D at document level. Ignored while typing. */
export function usePlaybackKeybindings(readOnly = false): void {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent): void {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (isEditable(e.target)) return;
      const pb = usePlaybackStore.getState();
      if (readOnly && (e.key === " " || e.key === "ArrowRight" || e.key === "D" || e.key === "d")) return;
      switch (e.key) {
        case " ":
          // A focused button keeps its own Space activation.
          if (isActivatable(e.target)) return;
          e.preventDefault();
          if (pb.playing) pb.pause();
          else pb.play();
          return;
        case "ArrowLeft":
          e.preventDefault();
          void (e.shiftKey ? pb.stepWindowBack() : pb.stepBack());
          return;
        case "ArrowRight":
          e.preventDefault();
          void (e.shiftKey ? pb.stepWindowForward() : pb.stepForward());
          return;
        case "D":
        case "d":
          if (!e.shiftKey) return;
          e.preventDefault();
          void pb.fastForwardToDisruptionOnset();
          return;
        default:
          return;
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [readOnly]);
}

/** `readOnly` (an engine-version mismatch) removes every control that would compute new hours. */
export function PlaybackControls({
  readOnly = false,
  waitingForTurn = false,
  onJumpToMove,
}: {
  readOnly?: boolean;
  waitingForTurn?: boolean;
  onJumpToMove?: (() => void) | undefined;
} = {}) {
  const playing = usePlaybackStore((s) => s.playing);
  const speed = usePlaybackStore((s) => s.speed);
  const mode = usePlaybackStore((s) => s.autoPauseMode);
  const reason = usePlaybackStore((s) => s.pauseReason);
  const busy = usePlaybackStore((s) => s.busy);
  const pb = usePlaybackStore.getState;

  return (
    <section
      aria-label="Playback controls"
      className="flex flex-wrap items-center gap-2.5 rounded-[8px] border border-hairline bg-surface/75 p-2 backdrop-blur-sm"
    >
      {readOnly ? null : (
        <button
          type="button"
          className={`inline-flex min-h-11 min-w-[6.25rem] items-center justify-center gap-2 rounded-[6px] px-4 text-sm font-semibold transition-all duration-150 active:scale-[0.98] ${
            playing
              ? "border border-amber bg-raised text-amber shadow-[0_0_18px_rgba(192,132,252,0.28)]"
              : "bg-amber text-ink shadow-[0_0_20px_rgba(192,132,252,0.32)] hover:bg-amber-hot"
          }`}
          aria-pressed={playing}
          onClick={() => {
            if (playing) {
              pb().pause();
              return;
            }
            if (waitingForTurn && mode === "every_decision_window") {
              onJumpToMove?.();
            }
            pb().play();
          }}
        >
          {playing ? <Pause aria-hidden size={17} /> : <Play aria-hidden size={17} />}
          {playing ? "Pause" : "Play"}
        </button>
      )}

      {readOnly ? null : (
        <div
          role="group"
          aria-label="Speed"
          className="inline-flex items-center gap-1 rounded-[8px] border border-edge/60 bg-ink/80 p-1"
        >
          {SPEEDS.map((s) => {
            const active = speed === s.speed;
            return (
              <button
                key={s.speed}
                type="button"
                className={`inline-flex min-h-9 min-w-[3.75rem] items-center justify-center rounded-[5px] px-3 text-sm font-medium transition-all duration-150 ${
                  active
                    ? "bg-amber text-ink shadow-[0_0_14px_rgba(192,132,252,0.35)]"
                    : "text-ivory-dim hover:bg-raised hover:text-ivory"
                }`}
                aria-pressed={active}
                title={s.hint}
                onClick={() => pb().setSpeed(s.speed)}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      <div role="group" aria-label="Move through time" className="flex flex-wrap gap-1.5">
        <button type="button" className={stepBtn} onClick={() => void pb().stepBack()}>
          <StepBack aria-hidden size={16} />
          Previous moment
        </button>
        {readOnly ? null : (
          <>
            <button type="button" className={stepBtn} onClick={() => void pb().stepForward()}>
              <StepForward aria-hidden size={16} />
              Next moment
            </button>
            <button type="button" className={stepBtn} onClick={() => void pb().fastForwardToDecisionWindow()}>
              <FastForward aria-hidden size={16} />
              Skip to next move
            </button>
            <button type="button" className={stepBtn} onClick={() => void pb().fastForwardToDisruptionOnset()}>
              <TriangleAlert aria-hidden size={16} />
              Skip to next surprise
            </button>
          </>
        )}
      </div>

      {readOnly ? null : (
        <label className="flex items-center gap-2 text-xs text-ivory-dim">
          Pause automatically at
          <select
            className="min-h-11 rounded-[6px] border border-edge/70 bg-ink px-2.5 text-sm text-ivory transition-colors hover:border-amber"
            value={mode}
            onChange={(e) => {
              const next: AutoPauseMode =
                e.target.value === "disruption_onsets_only" ? "disruption_onsets_only" : "every_decision_window";
              pb().setAutoPauseMode(next);
            }}
          >
            <option value="every_decision_window">every decision moment</option>
            <option value="disruption_onsets_only">surprises only</option>
          </select>
        </label>
      )}

      {!readOnly && waitingForTurn && !playing && onJumpToMove !== undefined ? (
        <button
          type="button"
          onClick={onJumpToMove}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-amber/70 bg-amber/15 px-3.5 text-xs font-semibold text-amber shadow-[0_0_16px_rgba(192,132,252,0.2)] transition-colors hover:bg-amber hover:text-ink"
        >
          <ArrowDown aria-hidden size={14} />
          Your turn · Go to options
        </button>
      ) : null}

      <span role="status" className="text-sm text-ivory-dim" data-testid="playback-status">
        {playing ? `Playing (${SPEEDS.find((s) => s.speed === speed)?.label ?? ""})` : reason !== null ? PAUSE_TEXT[reason] : "Paused"}
        {busy ? " · working" : ""}
      </span>

      <InfoPopover label="keyboard shortcuts" align="end" trigger={<span aria-hidden>?</span>}>
        <span className="block font-medium">Keyboard shortcuts</span>
        <ul className="mt-1 space-y-1" data-testid="key-hints">
          {KEY_HINTS.map((h) => (
            <li key={h.keys}>
              <kbd className="rounded-[4px] border border-hairline px-1 text-xs">{h.keys}</kbd> {h.action}
            </li>
          ))}
        </ul>
        <MarkerLegend />
      </InfoPopover>
    </section>
  );
}
