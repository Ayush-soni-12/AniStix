"use client";

import { useState } from "react";
import type { StickerTrigger } from "@anistix/core";
import { KiraPowerUp, KiraVictory, KiraWave } from "@anistix/react";

const HERO_TRIGGERS: Array<{ id: StickerTrigger; label: string }> = [
  { id: "loop", label: "loop" },
  { id: "hover", label: "hover" },
  { id: "click", label: "click" },
];

export function HeroStage() {
  const [activeTrigger, setActiveTrigger] = useState<StickerTrigger>("loop");
  const [activeSticker, setActiveSticker] = useState<"wave" | "power" | "victory">("wave");

  const componentTag =
    activeSticker === "wave"
      ? "KiraWave"
      : activeSticker === "power"
        ? "KiraPowerUp"
        : "KiraVictory";

  return (
    <div
      className="relative flex flex-col gap-3 overflow-hidden rounded-[14px] border border-[var(--as-line)] bg-[var(--as-well)] as-halftone p-4 sm:block sm:h-[400px] sm:p-0"
      aria-label="Interactive AniStix JSX and sticker preview stage"
    >
      {/* Stageshow Corner-Bleed Hero Window (sits in upper-left, satellite covers only lower-right filler) */}
      <div
        className="rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)] sm:absolute sm:left-6 sm:top-6 sm:right-[-28px] sm:bottom-[-28px] sm:rounded-tl-[12px] sm:rounded-tr-none sm:rounded-b-none"
        style={{ boxShadow: "var(--as-shadow-hero)" }}
      >
        {/* Window Chrome */}
        <div className="flex h-[38px] items-center justify-between border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-3.5 rounded-t-[11px] sm:rounded-tr-none">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-[var(--as-line)]" />
            <span className="size-2.5 rounded-full bg-[var(--as-line)]" />
            <span className="size-2.5 rounded-full bg-[var(--as-line)]" />
          </div>
          <div className="rounded-full border border-[var(--as-line-faint)] bg-[var(--as-surface)] px-3 py-0.5 font-mono text-[11px] text-[var(--as-text-faint)]">
            WelcomeCard.tsx
          </div>
          <div className="w-8" aria-hidden="true" />
        </div>

        {/* Real focal code lines at top; quiet filler Bars at lower-left */}
        <div className="p-4 sm:px-5 sm:pt-4 sm:pb-6 font-mono text-[12px] leading-6 text-[var(--as-text)]">
          <div className="truncate pr-8 text-[var(--as-text-faint)]">
            import &#123;{" "}
            <span className="font-medium text-[var(--as-text-strong)]">
              {componentTag}
            </span>{" "}
            &#125; from &quot;@anistix/react&quot;;
          </div>
          <div className="mt-2">
            <span className="text-[var(--as-accent)]">&lt;{componentTag}</span>
          </div>
          <div className="pl-4">
            size=&#123;<span className="text-[var(--as-accent-2)]">136</span>&#125;
          </div>
          <div className="pl-4 flex flex-wrap items-center gap-1.5">
            <span>trigger=</span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--as-line)] bg-[var(--as-well)] p-0.5">
              {HERO_TRIGGERS.map((item) => {
                const selected = activeTrigger === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTrigger(item.id)}
                    className={`rounded px-1.5 py-0.5 text-[11px] leading-none transition-colors cursor-pointer ${
                      selected
                        ? "bg-[var(--as-accent)] text-white"
                        : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
                    }`}
                  >
                    &quot;{item.id}&quot;
                  </button>
                );
              })}
            </span>
          </div>
          <div>
            <span className="text-[var(--as-accent)]">/&gt;</span>
          </div>

          {/* Quiet filler Bars positioned in lower-left away from right satellite */}
          <div className="hidden sm:block mt-6 space-y-2.5 max-w-[200px]" aria-hidden="true">
            <div className="h-2 w-28 rounded-full bg-[var(--as-bar)]" />
            <div className="h-2 w-44 rounded-full bg-[var(--as-bar)]" />
            <div className="h-2 w-36 rounded-full bg-[var(--as-bar)]" />
          </div>
        </div>
      </div>

      {/* Straddling Satellite Card — placed cleanly on lower-right over quiet space */}
      <div
        className="z-10 w-full rounded-[12px] border border-[var(--as-line)] bg-[var(--as-raised)] p-3 sm:absolute sm:bottom-4 sm:right-4 sm:w-[228px]"
        style={{ boxShadow: "var(--as-shadow-satellite)" }}
      >
        <div className="flex items-center justify-between gap-2 pb-2">
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-[var(--as-text-faint)]">
            {activeTrigger === "hover"
              ? "Hover mode"
              : activeTrigger === "click"
                ? "Click mode"
                : "Live loop"}
          </span>
          <div className="flex items-center gap-1">
            {(
              [
                { id: "wave", label: "Wave" },
                { id: "power", label: "Power" },
                { id: "victory", label: "Win" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveSticker(btn.id)}
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] leading-none transition-colors cursor-pointer ${
                  activeSticker === btn.id
                    ? "bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                    : "text-[var(--as-text-faint)] hover:bg-[var(--as-well)]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex h-[138px] items-center justify-center rounded-lg border border-[var(--as-line-faint)] bg-[var(--as-well)]">
          {activeSticker === "wave" && (
            <KiraWave
              size={122}
              trigger={activeTrigger}
              label="Kira waving hello"
            />
          )}
          {activeSticker === "power" && (
            <KiraPowerUp
              size={122}
              trigger={activeTrigger}
              label="Kira powering up"
            />
          )}
          {activeSticker === "victory" && (
            <KiraVictory
              size={122}
              trigger={activeTrigger}
              label="Kira celebrating victory"
            />
          )}
        </div>
      </div>
    </div>
  );
}
