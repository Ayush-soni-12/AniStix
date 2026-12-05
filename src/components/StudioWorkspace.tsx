"use client";

import { useState } from "react";
import { StudioEditor } from "./StudioEditor";
import { SvgAnimatorStudio } from "./SvgAnimatorStudio";

type StudioMode = "mixer" | "svg-animator";

export function StudioWorkspace() {
  const [mode, setMode] = useState<StudioMode>("mixer");

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex flex-col gap-4 border-b border-[var(--as-line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--as-line)] bg-[var(--as-surface)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
            <span
              className="size-1.5 rounded-full bg-[var(--as-accent)]"
              aria-hidden="true"
            />
            {mode === "mixer"
              ? "Phase 1 // Mascot Mixer & Palette Studio"
              : "Phase 2 // Bring Your Own SVG Animator"}
          </div>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--as-text-strong)] sm:text-3xl">
            {mode === "mixer"
              ? "Build Your Own AniStix Sticker"
              : "Animate Any Custom SVG"}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-[var(--as-text)]">
            {mode === "mixer"
              ? "Mix a mascot base, facial expression, prop overlay, motion rig, and custom 5-token palette—then export a React component or standalone SVG."
              : "Paste or upload any vector SVG, pick a target layer or whole frame, attach a reduced-motion-safe CSS rig, and export ready-to-use TSX or SVG."}
          </p>
        </div>

        {/* Mode Switcher */}
        <div
          className="inline-flex rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-1 self-start sm:self-auto"
          role="tablist"
          aria-label="AniStix Studio mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "mixer"}
            onClick={() => setMode("mixer")}
            className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              mode === "mixer"
                ? "bg-[var(--as-surface)] font-medium text-[var(--as-text-strong)] shadow-xs"
                : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
            }`}
          >
            01 · Mascot Mixer
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "svg-animator"}
            onClick={() => setMode("svg-animator")}
            className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
              mode === "svg-animator"
                ? "bg-[var(--as-surface)] font-medium text-[var(--as-text-strong)] shadow-xs"
                : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
            }`}
          >
            02 · Animate Your SVG
          </button>
        </div>
      </div>

      {mode === "mixer" ? <StudioEditor /> : <SvgAnimatorStudio />}
    </section>
  );
}

