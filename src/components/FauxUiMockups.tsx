import type { ReactNode } from "react";

export type StageContextMode =
  | "paper"
  | "studio"
  | "grid"
  | "empty-state"
  | "not-found"
  | "toast"
  | "ai-chat"
  | "access-denied";

interface FauxUiWrapperProps {
  mode: Exclude<StageContextMode, "paper" | "studio" | "grid">;
  stickerNode: ReactNode;
}

export function FauxUiMockup({ mode, stickerNode }: FauxUiWrapperProps) {
  if (mode === "empty-state") {
    return (
      <div
        className="w-full max-w-[440px] overflow-hidden rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)]"
        style={{ boxShadow: "var(--as-shadow-hero)" }}
      >
        <div className="flex h-[34px] items-center justify-between border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
          </div>
          <div className="font-mono text-[11px] text-[var(--as-text-faint)]">
            Quests
          </div>
          <div className="w-6" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-[84px_1fr] min-h-[248px]">
          <div
            className="border-r border-[var(--as-line-faint)] bg-[var(--as-chrome)] p-3 space-y-2.5"
            aria-hidden="true"
          >
            <div className="h-2.5 w-12 rounded-full bg-[var(--as-bar)]" />
            <div className="h-2 w-14 rounded-full bg-[var(--as-bar)]" />
            <div className="h-2 w-10 rounded-full bg-[var(--as-bar)]" />
            <div className="h-2 w-13 rounded-full bg-[var(--as-bar)]" />
          </div>
          <div className="flex flex-col items-center justify-center p-5 text-center">
            <div className="mb-2">{stickerNode}</div>
            <div className="text-sm font-semibold text-[var(--as-text-strong)]">
              No quests active
            </div>
            <div className="mt-1 text-xs text-[var(--as-text-faint)]">
              Pick a mission to kick off your run.
            </div>
            <div className="mt-3 inline-flex h-7 items-center rounded-md bg-[var(--as-accent)] px-3 text-xs font-medium text-white">
              Create quest
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "not-found") {
    return (
      <div
        className="w-full max-w-[440px] overflow-hidden rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)]"
        style={{ boxShadow: "var(--as-shadow-hero)" }}
      >
        <div className="flex h-[34px] items-center justify-between border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
          </div>
          <div className="rounded-full border border-[var(--as-line-faint)] bg-[var(--as-surface)] px-3 py-0.5 font-mono text-[10px] text-[var(--as-text-faint)]">
            anistix.dev/404
          </div>
          <div className="w-6" aria-hidden="true" />
        </div>

        <div className="flex flex-col items-center justify-center px-6 py-6 text-center">
          <div>{stickerNode}</div>
          <div className="mt-1 font-mono text-xs uppercase tracking-widest text-[var(--as-accent)]">
            Error 404
          </div>
          <div className="mt-1 text-base font-semibold text-[var(--as-text-strong)]">
            This portal went missing
          </div>
          <div className="mt-3 inline-flex h-7 items-center rounded-md border border-[var(--as-line)] bg-[var(--as-chrome)] px-3 text-xs font-medium text-[var(--as-text-strong)]">
            Back home
          </div>
        </div>
      </div>
    );
  }

  if (mode === "ai-chat") {
    return (
      <div
        className="w-full max-w-[440px] overflow-hidden rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)]"
        style={{ boxShadow: "var(--as-shadow-hero)" }}
      >
        <div className="flex h-[34px] items-center justify-between border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
          </div>
          <div className="font-mono text-[11px] text-[var(--as-text-faint)]">
            Kira Copilot
          </div>
          <div className="w-6" aria-hidden="true" />
        </div>

        <div className="p-4 space-y-3 min-h-[248px] flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="ml-auto max-w-[260px] rounded-xl rounded-br-sm bg-[var(--as-accent)] px-3 py-2 text-xs text-white">
              Generate an empty-state hero with Kira.
            </div>
            <div className="flex items-end gap-2.5">
              <div className="shrink-0 rounded-xl border border-[var(--as-line-faint)] bg-[var(--as-well)] p-1.5">
                {stickerNode}
              </div>
              <div className="rounded-xl rounded-bl-sm border border-[var(--as-line)] bg-[var(--as-raised)] px-3 py-2.5 text-xs text-[var(--as-text)]">
                <div className="font-medium text-[var(--as-text-strong)]">
                  Thinking through variants...
                </div>
                <div className="mt-1.5 h-2 w-36 rounded-full bg-[var(--as-bar)]" />
                <div className="mt-1.5 h-2 w-24 rounded-full bg-[var(--as-bar)]" />
              </div>
            </div>
          </div>
          <div
            className="flex h-8 items-center justify-between rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] px-3 text-[11px] text-[var(--as-text-faint)]"
            aria-hidden="true"
          >
            <span>Reply to Kira...</span>
            <span className="font-mono text-[10px]">⌘↵</span>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "access-denied") {
    return (
      <div
        className="w-full max-w-[440px] overflow-hidden rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)]"
        style={{ boxShadow: "var(--as-shadow-hero)" }}
      >
        <div className="flex h-[34px] items-center justify-between border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
            <span className="size-2 rounded-full bg-[var(--as-line)]" />
          </div>
          <div className="rounded-full border border-[var(--as-line-faint)] bg-[var(--as-surface)] px-3 py-0.5 font-mono text-[10px] text-[var(--as-text-faint)]">
            vault.anistix.dev
          </div>
          <div className="w-6" aria-hidden="true" />
        </div>

        <div className="flex min-h-[248px] flex-col items-center justify-center px-6 py-5 text-center">
          <div>{stickerNode}</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[var(--as-accent)]">
            Access 403 · Guarded
          </div>
          <div className="mt-1 text-sm font-semibold text-[var(--as-text-strong)]">
            Admin key required for this area
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex h-7 items-center rounded-md bg-[var(--as-accent)] px-3 text-xs font-medium text-white">
              Unlock access
            </span>
            <span className="inline-flex h-7 items-center rounded-md border border-[var(--as-line)] bg-[var(--as-chrome)] px-3 text-xs font-medium text-[var(--as-text-strong)]">
              Go back
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Toast / Achievement context
  return (
    <div className="relative w-full max-w-[420px] overflow-hidden rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5 min-h-[248px]">
      {/* Quiet background app lines */}
      <div className="space-y-3 opacity-70" aria-hidden="true">
        <div className="h-3 w-32 rounded-full bg-[var(--as-bar)]" />
        <div className="h-2.5 w-64 rounded-full bg-[var(--as-bar)]" />
        <div className="h-2.5 w-48 rounded-full bg-[var(--as-bar)]" />
        <div className="h-2.5 w-56 rounded-full bg-[var(--as-bar)]" />
      </div>

      {/* Floating Notification / Toast */}
      <div
        className="mt-6 flex items-center gap-3.5 rounded-[12px] border border-[var(--as-line)] bg-[var(--as-raised)] p-3.5"
        style={{ boxShadow: "var(--as-shadow-satellite)" }}
      >
        <div className="shrink-0 rounded-lg bg-[var(--as-well)] p-1.5">
          {stickerNode}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-[var(--as-text-strong)]">
            Deploy complete
          </div>
          <div className="mt-0.5 text-xs text-[var(--as-text-faint)]">
            v0.1.0 is live on production edge.
          </div>
        </div>
        <div className="rounded-md bg-[var(--as-accent-soft)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--as-accent)]">
          LIVE
        </div>
      </div>
    </div>
  );
}

