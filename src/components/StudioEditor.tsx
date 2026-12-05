"use client";

import { useMemo, useState } from "react";
import type { ReducedMotionMode, StickerTrigger } from "@anistix/core";
import { StickerBase } from "@anistix/react";
import {
  buildStudioInnerMarkup,
  buildStudioMetaJson,
  buildStudioStandaloneSvg,
  buildStudioTsxSnippet,
  getMascotOption,
  slugifyStickerId,
  STUDIO_EXPRESSIONS,
  STUDIO_MASCOTS,
  STUDIO_MOTIONS,
  STUDIO_PROPS,
  toComponentName,
  type StudioConfig,
  type StudioExpressionId,
  type StudioMascotId,
  type StudioMotionId,
  type StudioPalette,
  type StudioPropId,
} from "@/lib/studio-rig";
import { CopyButton } from "./CopyButton";
import { FauxUiMockup, type StageContextMode } from "./FauxUiMockups";

const TRIGGERS: StickerTrigger[] = ["loop", "hover", "click", "mount"];

const CONTEXT_MODES: Array<{ id: StageContextMode; label: string }> = [
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
  { id: "grid", label: "Grid" },
  { id: "empty-state", label: "Empty UI" },
  { id: "not-found", label: "404 UI" },
  { id: "toast", label: "Toast UI" },
  { id: "ai-chat", label: "AI Chat" },
  { id: "access-denied", label: "403 UI" },
];

const PALETTE_FIELDS: Array<{ key: keyof StudioPalette; label: string }> = [
  { key: "primary", label: "Primary" },
  { key: "secondary", label: "Secondary" },
  { key: "accent", label: "Accent" },
  { key: "ink", label: "Ink" },
  { key: "fx", label: "FX" },
];

type ExportTab = "tsx" | "svg" | "meta";

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function capitalizeWord(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function StudioEditor() {
  const [name, setName] = useState("Ignis Remix");
  const [mascot, setMascot] = useState<StudioMascotId>("ignis");
  const [expression, setExpression] = useState<StudioExpressionId>("happy");
  const [prop, setProp] = useState<StudioPropId>("flask");
  const [motion, setMotion] = useState<StudioMotionId>("float");
  const [palette, setPalette] = useState<StudioPalette>(
    getMascotOption("ignis").defaultPalette
  );

  // Playback & preview controls
  const [size, setSize] = useState(156);
  const [speed, setSpeed] = useState(1);
  const [trigger, setTrigger] = useState<StickerTrigger>("loop");
  const [loop, setLoop] = useState(true);
  const [reducedMotion, setReducedMotion] =
    useState<ReducedMotionMode>("auto");
  const [contextMode, setContextMode] = useState<StageContextMode>("studio");
  const [replayKey, setReplayKey] = useState(0);
  const [exportTab, setExportTab] = useState<ExportTab>("tsx");

  const mascotOption = getMascotOption(mascot);
  const motionOption =
    STUDIO_MOTIONS.find((m) => m.id === motion) ?? STUDIO_MOTIONS[0];

  const config: StudioConfig = useMemo(
    () => ({
      name,
      mascot,
      expression,
      prop,
      motion,
      palette,
      trigger,
      durationMs: motionOption.durationMs,
    }),
    [
      name,
      mascot,
      expression,
      prop,
      motion,
      palette,
      trigger,
      motionOption.durationMs,
    ]
  );

  const stickerId = useMemo(() => slugifyStickerId(name), [name]);
  const componentName = useMemo(() => toComponentName(name), [name]);

  const reactRender = useMemo(
    () => buildStudioInnerMarkup(config, true),
    [config]
  );

  const standaloneSvg = useMemo(
    () => buildStudioStandaloneSvg(config),
    [config]
  );
  const tsxSnippet = useMemo(() => buildStudioTsxSnippet(config), [config]);
  const metaJson = useMemo(() => buildStudioMetaJson(config), [config]);

  const activeSnippet =
    exportTab === "tsx"
      ? tsxSnippet
      : exportTab === "svg"
        ? standaloneSvg
        : metaJson;

  function handleSelectMascot(nextMascot: StudioMascotId) {
    const nextOption = getMascotOption(nextMascot);
    setMascot(nextMascot);
    setPalette(nextOption.defaultPalette);
    setName(`${nextOption.label} ${capitalizeWord(expression)}`);
    setReplayKey((k) => k + 1);
  }

  function handleRandomize() {
    const randMascot =
      STUDIO_MASCOTS[Math.floor(Math.random() * STUDIO_MASCOTS.length)];
    const randExpr =
      STUDIO_EXPRESSIONS[
        Math.floor(Math.random() * STUDIO_EXPRESSIONS.length)
      ];
    const randProp =
      STUDIO_PROPS[Math.floor(Math.random() * STUDIO_PROPS.length)];
    const randMotion =
      STUDIO_MOTIONS[Math.floor(Math.random() * STUDIO_MOTIONS.length)];
    const randPreset =
      randMascot.presets[Math.floor(Math.random() * randMascot.presets.length)];

    setMascot(randMascot.id);
    setExpression(randExpr.id);
    setProp(randProp.id);
    setMotion(randMotion.id);
    setPalette(randPreset.palette);
    setName(`${randMascot.label} ${randExpr.label}`);
    setReplayKey((k) => k + 1);
  }

  function handlePaletteToken(key: keyof StudioPalette, value: string) {
    setPalette((prev) => ({ ...prev, [key]: value }));
  }

  const isMockupContext =
    contextMode === "empty-state" ||
    contextMode === "not-found" ||
    contextMode === "toast" ||
    contextMode === "ai-chat" ||
    contextMode === "access-denied";

  const effectiveMockupSize =
    contextMode === "toast"
      ? Math.min(size, 64)
      : contextMode === "ai-chat"
        ? Math.min(size, 84)
        : Math.min(size, 132);

  const stageGroundClass =
    contextMode === "paper"
      ? "as-ground-paper"
      : contextMode === "studio"
        ? "as-ground-studio"
        : contextMode === "grid"
          ? "as-checkerboard"
          : "bg-[var(--as-well)] as-halftone";

  const stickerPreview = (
    <StickerBase
      stickerId={stickerId}
      viewBox="0 0 240 240"
      defaultDurationMs={config.durationMs}
      defaultTrigger={trigger}
      size={isMockupContext ? effectiveMockupSize : size}
      speed={speed}
      trigger={trigger}
      loop={loop}
      reducedMotion={reducedMotion}
      palette={palette}
      replayKey={replayKey}
      label={name || "Custom AniStix Sticker"}
    >
      <style dangerouslySetInnerHTML={{ __html: reactRender.css }} />
      <g dangerouslySetInnerHTML={{ __html: reactRender.bodyMarkup }} />
    </StickerBase>
  );

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      {/* Left: Modular Controls */}
      <div className="space-y-5 rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5">
        <div className="flex items-center justify-between border-b border-[var(--as-line-faint)] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
            Modular Mascot Builder
          </span>
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex h-7.5 items-center gap-1.5 rounded-md border border-[var(--as-accent)] bg-[var(--as-accent-soft)] px-2.5 font-mono text-[11px] font-medium text-[var(--as-accent)] hover:brightness-110 transition-all cursor-pointer"
          >
            <span>✦</span>
            <span>Randomize Remix</span>
          </button>
        </div>

        {/* Sticker Identity */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="block space-y-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              Sticker Name
            </span>
            <input
              type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                placeholder="e.g. Ignis Turbo"
                className="h-9 w-full rounded-md border border-[var(--as-line)] bg-[var(--as-well)] px-3 text-sm text-[var(--as-text-strong)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--as-accent)]"
              />
            </label>
            <div className="rounded-md border border-[var(--as-line-faint)] bg-[var(--as-well)] px-3 py-2 font-mono text-[11px] text-[var(--as-text-faint)]">
              &lt;{componentName} /&gt;
            </div>
          </div>

          {/* 1. Mascot Base */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              01 // Mascot Base
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {STUDIO_MASCOTS.map((item) => {
                const active = mascot === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectMascot(item.id)}
                    className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] text-[var(--as-text-strong)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                    }`}
                  >
                    <div className="text-xs font-semibold text-[var(--as-text-strong)]">
                      {item.label}
                    </div>
                    <div className="truncate font-mono text-[10px] text-[var(--as-text-faint)]">
                      {item.role}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Expression */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              02 // Facial Expression
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {STUDIO_EXPRESSIONS.map((item) => {
                const active = expression === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setExpression(item.id)}
                    className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] font-semibold text-[var(--as-text-strong)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
                      {item.glyph}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Prop Overlay */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              03 // Prop &amp; FX Overlay
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {STUDIO_PROPS.map((item) => {
                const active = prop === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProp(item.id)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      active
                        ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Motion Rig */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              04 // Animation Rig
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {STUDIO_MOTIONS.map((item) => {
                const active = motion === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMotion(item.id);
                      setReplayKey((k) => k + 1);
                    }}
                    className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] text-[var(--as-text-strong)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                    }`}
                  >
                    <div className="text-xs font-medium">{item.label}</div>
                    <div className="font-mono text-[10px] text-[var(--as-text-faint)]">
                      {item.durationMs}ms
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Custom 5-Token Palette */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                05 // Palette Tokens
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {mascotOption.presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPalette(preset.palette)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--as-line)] bg-[var(--as-well)] px-2 py-0.5 text-[11px] text-[var(--as-text)] hover:bg-[var(--as-chrome)] cursor-pointer"
                  >
                    <span
                      className="size-2 rounded-full"
                      style={{ background: preset.palette.primary }}
                      aria-hidden="true"
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {PALETTE_FIELDS.map(({ key, label }) => (
                <label
                  key={key}
                  className="flex flex-col gap-1 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-2 cursor-pointer"
                >
                  <span className="font-mono text-[10px] uppercase text-[var(--as-text-faint)]">
                    {label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="color"
                      value={palette[key]}
                      onChange={(e) => handlePaletteToken(key, e.target.value)}
                      aria-label={`${label} color`}
                      className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <span className="font-mono text-[10px] uppercase text-[var(--as-text-strong)]">
                      {palette[key]}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Live Stage + Playback + Code Export */}
        <div
          className="overflow-hidden rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)]"
          style={{ boxShadow: "var(--as-shadow-ground)" }}
        >
          {/* Context Ground Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1">
              {CONTEXT_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setContextMode(mode.id)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    contextMode === mode.id
                      ? "bg-[var(--as-surface)] text-[var(--as-text-strong)] shadow-xs"
                      : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--as-text-strong)] hover:bg-[var(--as-well)] cursor-pointer"
            >
              ↻ Replay
            </button>
          </div>

          {/* Interactive Stage */}
          <div
            className={`relative flex min-h-[296px] items-center justify-center p-6 ${stageGroundClass}`}
          >
            {isMockupContext ? (
              <FauxUiMockup
                mode={
                  contextMode as Exclude<
                    StageContextMode,
                    "paper" | "studio" | "grid"
                  >
                }
                stickerNode={stickerPreview}
              />
            ) : (
              stickerPreview
            )}
          </div>

          {/* Playback Controls + Export */}
          <div className="space-y-4 border-t border-[var(--as-line-faint)] p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--as-text-strong)]">
                    Size
                  </span>
                  <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
                    {size}px
                  </span>
                </div>
                <input
                  type="range"
                  min={72}
                  max={220}
                  step={4}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="mt-2 w-full"
                />
              </label>

              <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--as-text-strong)]">
                    Speed
                  </span>
                  <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
                    {speed.toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="mt-2 w-full"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-1">
                {TRIGGERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setTrigger(item);
                      setLoop(item === "loop" || item === "hover");
                      setReplayKey((k) => k + 1);
                    }}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      trigger === item
                        ? "bg-[var(--as-surface)] text-[var(--as-text-strong)] shadow-xs"
                        : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--as-text-strong)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loop}
                    onChange={(e) => setLoop(e.target.checked)}
                  />
                  <span>Loop</span>
                </label>

                <select
                  aria-label="Reduced motion mode"
                  value={reducedMotion}
                  onChange={(e) =>
                    setReducedMotion(e.target.value as ReducedMotionMode)
                  }
                  className="h-7 rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-2 font-mono text-[11px] text-[var(--as-text-strong)]"
                >
                  <option value="auto">RM: auto</option>
                  <option value="never">RM: force play</option>
                  <option value="always">RM: static frame</option>
                </select>
              </div>
            </div>

            {/* Export Tabs */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <div className="flex items-center gap-1 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-1">
                  {(
                    [
                      { id: "tsx", label: "TSX Component" },
                      { id: "svg", label: "Animated SVG" },
                      { id: "meta", label: "meta.json" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setExportTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                        exportTab === tab.id
                          ? "bg-[var(--as-surface)] text-[var(--as-text-strong)] shadow-xs"
                          : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
                  id: {stickerId}
                </span>
              </div>

              <div className="max-h-52 overflow-auto rounded-lg border border-[var(--as-line)] bg-[var(--as-well)]">
                <pre className="p-3 font-mono text-[11px] leading-5 text-[var(--as-text-strong)]">
                  <code>{activeSnippet}</code>
                </pre>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <CopyButton
                  text={activeSnippet}
                  label={
                    exportTab === "tsx"
                      ? "Copy TSX"
                      : exportTab === "svg"
                        ? "Copy SVG"
                        : "Copy meta.json"
                  }
                  variant="primary"
                />
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      `${stickerId}.svg`,
                      standaloneSvg,
                      "image/svg+xml"
                    )
                  }
                  className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-3 text-xs font-medium text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] cursor-pointer"
                >
                  <span className="font-mono text-[11px]">↓</span>
                  <span>Download .svg</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadTextFile(
                      "meta.json",
                      metaJson,
                      "application/json"
                    )
                  }
                  className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-3 text-xs font-medium text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] cursor-pointer"
                >
                  <span className="font-mono text-[11px]">↓</span>
                  <span>Download meta.json</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}

