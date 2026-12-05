"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import type { ReducedMotionMode, StickerTrigger } from "@anistix/core";
import { StickerBase } from "@anistix/react";
import { slugifyStickerId, toComponentName } from "@/lib/studio-rig";
import {
  buildCustomStandaloneSvg,
  buildCustomSvgOutput,
  buildCustomTsxSnippet,
  CUSTOM_MOTIONS,
  getInitialSampleAsset,
  SAMPLE_CUSTOM_SVGS,
  sanitizeAndParseSvg,
  type CustomBackdropId,
  type CustomMotionId,
  type CustomSvgConfig,
  type ParsedSvgAsset,
  type SampleSvgEntry,
} from "@/lib/studio-svg-animator";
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

const BACKDROPS: Array<{ id: CustomBackdropId; label: string }> = [
  { id: "none", label: "None" },
  { id: "squircle", label: "Squircle" },
  { id: "circle", label: "Circle" },
];

const MAX_UPLOAD_BYTES = 512 * 1024;

type ExportTab = "tsx" | "svg";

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

export function SvgAnimatorStudio() {
  const initialSample = SAMPLE_CUSTOM_SVGS[0];
  const [name, setName] = useState(initialSample.name);
  const [rawSvg, setRawSvg] = useState(initialSample.svg);
  const [asset, setAsset] = useState<ParsedSvgAsset>(() =>
    getInitialSampleAsset(initialSample)
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  // SVG Editing: Colors, Transform, Backing
  const [colorOverrides, setColorOverrides] = useState<Record<string, string>>(
    {}
  );
  const [monochromeEnabled, setMonochromeEnabled] = useState(false);
  const [monochromeColor, setMonochromeColor] = useState("#FF3D6E");
  const [paddingScale, setPaddingScale] = useState<number>(0.9);
  const [rotateDeg, setRotateDeg] = useState<number>(0);
  const [flipX, setFlipX] = useState<boolean>(false);
  const [flipY, setFlipY] = useState<boolean>(false);
  const [opacity, setOpacity] = useState<number>(1);
  const [backdrop, setBackdrop] = useState<CustomBackdropId>("none");
  const [backdropColor, setBackdropColor] = useState<string>("#FFFFFF");

  // Motion & FX state
  const [motion, setMotion] = useState<CustomMotionId>("float");
  const [durationMs, setDurationMs] = useState<number>(1600);
  const [targetLayer, setTargetLayer] = useState<string>("all");
  const [glowEnabled, setGlowEnabled] = useState<boolean>(false);
  const [glowColor, setGlowColor] = useState<string>("#38BDF8");

  // Stage & playback state
  const [size, setSize] = useState(160);
  const [speed, setSpeed] = useState(1);
  const [trigger, setTrigger] = useState<StickerTrigger>("loop");
  const [loop, setLoop] = useState(true);
  const [reducedMotion, setReducedMotion] =
    useState<ReducedMotionMode>("auto");
  const [contextMode, setContextMode] = useState<StageContextMode>("studio");
  const [replayKey, setReplayKey] = useState(0);
  const [exportTab, setExportTab] = useState<ExportTab>("tsx");

  const resolvedTargetLayer =
    targetLayer === "all" ||
    targetLayer === "stagger" ||
    asset.layers.some((l) => l.id === targetLayer)
      ? targetLayer
      : "all";

  const config: CustomSvgConfig = useMemo(
    () => ({
      name,
      motion,
      durationMs,
      trigger,
      targetLayer: resolvedTargetLayer,
      paddingScale,
      rotateDeg,
      flipX,
      flipY,
      opacity,
      backdrop,
      backdropColor,
      monochromeEnabled,
      monochromeColor,
      colorOverrides,
      glowEnabled,
      glowColor,
      asset,
    }),
    [
      name,
      motion,
      durationMs,
      trigger,
      resolvedTargetLayer,
      paddingScale,
      rotateDeg,
      flipX,
      flipY,
      opacity,
      backdrop,
      backdropColor,
      monochromeEnabled,
      monochromeColor,
      colorOverrides,
      glowEnabled,
      glowColor,
      asset,
    ]
  );

  const stickerId = useMemo(() => slugifyStickerId(name), [name]);
  const componentName = useMemo(() => toComponentName(name), [name]);

  const reactRender = useMemo(
    () =>
      asset.valid
        ? buildCustomSvgOutput(config, true)
        : { css: "", bodyMarkup: "" },
    [asset.valid, config]
  );

  const standaloneSvg = useMemo(
    () => (asset.valid ? buildCustomStandaloneSvg(config) : ""),
    [asset.valid, config]
  );
  const tsxSnippet = useMemo(
    () => (asset.valid ? buildCustomTsxSnippet(config) : ""),
    [asset.valid, config]
  );

  function applySvgInput(nextSvg: string, nextName?: string) {
    setRawSvg(nextSvg);
    setUploadError(null);
    const parsed = sanitizeAndParseSvg(nextSvg);
    setAsset(parsed);
    setColorOverrides({});
    setMonochromeEnabled(false);
    if (nextName) {
      setName(nextName);
    }
    setTargetLayer((prev) =>
      prev === "all" ||
      prev === "stagger" ||
      parsed.layers.some((l) => l.id === prev)
        ? prev
        : "all"
    );
    setReplayKey((k) => k + 1);
  }

  function handleSelectSample(sample: SampleSvgEntry) {
    applySvgInput(sample.svg, sample.name);
  }

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (
      !file.name.toLowerCase().endsWith(".svg") &&
      file.type !== "image/svg+xml"
    ) {
      setUploadError("Please upload an .svg vector file.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("SVG file is too large (max 512 KB).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result : "";
      const baseName = file.name.replace(/\.svg$/i, "").replace(/[-_]+/g, " ");
      applySvgInput(content, baseName || "Custom Upload");
    };
    reader.onerror = () => {
      setUploadError("Could not read that SVG file.");
    };
    reader.readAsText(file);
  }

  function handleSelectBackdrop(nextBackdrop: CustomBackdropId) {
    setBackdrop(nextBackdrop);
    if (nextBackdrop !== "none" && paddingScale > 0.78) {
      setPaddingScale(0.74);
    } else if (nextBackdrop === "none" && paddingScale < 0.85) {
      setPaddingScale(0.9);
    }
  }

  const hasColorChanges =
    monochromeEnabled || Object.keys(colorOverrides).length > 0;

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

  const stickerPreview = asset.valid ? (
    <StickerBase
      stickerId={stickerId}
      viewBox={asset.viewBox}
      defaultDurationMs={config.durationMs}
      defaultTrigger={trigger}
      size={isMockupContext ? effectiveMockupSize : size}
      speed={speed}
      trigger={trigger}
      loop={loop}
      reducedMotion={reducedMotion}
      replayKey={replayKey}
      label={name || "Custom Animated SVG"}
    >
      <style dangerouslySetInnerHTML={{ __html: reactRender.css }} />
      <g dangerouslySetInnerHTML={{ __html: reactRender.bodyMarkup }} />
    </StickerBase>
  ) : (
    <div className="max-w-xs rounded-lg border border-dashed border-[var(--as-line)] bg-[var(--as-surface)] p-4 text-center text-xs text-[var(--as-text-faint)]">
      {asset.error ?? "Paste a valid <svg> to preview your animation."}
    </div>
  );

  const activeSnippet = exportTab === "tsx" ? tsxSnippet : standaloneSvg;

  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      {/* Left: SVG Input, Color Editor, Transforms & Motion Rig */}
      <div className="space-y-5 rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5">
        {/* Identity */}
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
              placeholder="e.g. Rocket Launch"
              className="h-9 w-full rounded-md border border-[var(--as-line)] bg-[var(--as-well)] px-3 text-sm text-[var(--as-text-strong)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--as-accent)]"
            />
          </label>
          <div className="rounded-md border border-[var(--as-line-faint)] bg-[var(--as-well)] px-3 py-2 font-mono text-[11px] text-[var(--as-text-faint)]">
            &lt;{componentName} /&gt;
          </div>
        </div>

        {/* 1. Upload or Paste SVG */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              01 // Paste or Upload SVG
            </span>
            <label className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--as-accent)] bg-[var(--as-accent-soft)] px-2.5 font-mono text-[11px] font-medium text-[var(--as-accent)] hover:brightness-110 cursor-pointer">
              <span>↑ Upload .svg</span>
              <input
                type="file"
                accept=".svg,image/svg+xml"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase text-[var(--as-text-faint)]">
              Samples:
            </span>
            {SAMPLE_CUSTOM_SVGS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="rounded-full border border-[var(--as-line)] bg-[var(--as-well)] px-2.5 py-0.5 text-[11px] text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] cursor-pointer"
              >
                {sample.name}
              </button>
            ))}
          </div>

          <textarea
            value={rawSvg}
            onChange={(e) => applySvgInput(e.target.value)}
            rows={5}
            spellCheck={false}
            aria-label="SVG markup input"
            placeholder='<svg viewBox="0 0 240 240">...</svg>'
            className="mt-2.5 w-full rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-3 font-mono text-[11px] leading-5 text-[var(--as-text-strong)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--as-accent)]"
          />

          {(uploadError || (!asset.valid && asset.error)) && (
            <div className="mt-2 rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-500">
              {uploadError ?? asset.error}
            </div>
          )}

          {asset.warnings.length > 0 && (
            <div className="mt-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-600 dark:text-amber-300">
              Sanitized SVG: {asset.warnings.join(" · ")}
            </div>
          )}
        </div>

        {/* 2. SVG Colors & Tint */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              02 // SVG Colors ({asset.colors.length})
            </span>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--as-text-strong)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={monochromeEnabled}
                  onChange={(e) => setMonochromeEnabled(e.target.checked)}
                />
                <span>Tint all</span>
              </label>
              {monochromeEnabled && (
                <input
                  type="color"
                  value={monochromeColor}
                  onChange={(e) => setMonochromeColor(e.target.value)}
                  aria-label="Monochrome tint color"
                  className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              )}
              {hasColorChanges && (
                <button
                  type="button"
                  onClick={() => {
                    setColorOverrides({});
                    setMonochromeEnabled(false);
                  }}
                  className="rounded border border-[var(--as-line)] bg-[var(--as-well)] px-2 py-0.5 font-mono text-[10px] text-[var(--as-text)] hover:text-[var(--as-text-strong)] cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {asset.colors.length === 0 ? (
            <p className="mt-2 text-xs text-[var(--as-text-faint)]">
              No explicit hex/rgb colors detected. Enable &quot;Tint all&quot; to
              recolor default strokes/fills.
            </p>
          ) : (
            <div className="mt-2 flex flex-wrap gap-2">
              {asset.colors.map((origHex) => {
                const currentHex = colorOverrides[origHex] ?? origHex;
                return (
                  <label
                    key={origHex}
                    className={`flex items-center gap-2 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] px-2.5 py-1.5 cursor-pointer ${
                      monochromeEnabled ? "opacity-45" : ""
                    }`}
                  >
                    <input
                      type="color"
                      disabled={monochromeEnabled}
                      value={currentHex}
                      onChange={(e) =>
                        setColorOverrides((prev) => ({
                          ...prev,
                          [origHex]: e.target.value.toUpperCase(),
                        }))
                      }
                      aria-label={`Replace color ${origHex}`}
                      className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <span className="font-mono text-[10px] text-[var(--as-text-strong)]">
                      {currentHex}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. Transform & Sticker Backing */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              03 // Transform &amp; Backing
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setRotateDeg((deg) => ((deg + 90 + 180) % 360) - 180)
                }
                className="rounded border border-[var(--as-line)] bg-[var(--as-well)] px-2 py-0.5 font-mono text-[10px] text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] cursor-pointer"
              >
                ↻ 90°
              </button>
              <button
                type="button"
                onClick={() => setFlipX((v) => !v)}
                className={`rounded border px-2 py-0.5 font-mono text-[10px] cursor-pointer ${
                  flipX
                    ? "border-transparent bg-[var(--as-accent)] text-white"
                    : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text-strong)]"
                }`}
              >
                ↔ Flip H
              </button>
              <button
                type="button"
                onClick={() => setFlipY((v) => !v)}
                className={`rounded border px-2 py-0.5 font-mono text-[10px] cursor-pointer ${
                  flipY
                    ? "border-transparent bg-[var(--as-accent)] text-white"
                    : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text-strong)]"
                }`}
              >
                ↕ Flip V
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--as-text-strong)]">
                  Rotate
                </span>
                <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
                  {rotateDeg}°
                </span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={5}
                value={rotateDeg}
                onChange={(e) => setRotateDeg(Number(e.target.value))}
                className="mt-1.5 w-full"
              />
            </label>

            <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--as-text-strong)]">
                  Frame Fit
                </span>
                <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
                  {Math.round(paddingScale * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.65}
                max={1.15}
                step={0.02}
                value={paddingScale}
                onChange={(e) => setPaddingScale(Number(e.target.value))}
                className="mt-1.5 w-full"
              />
            </label>

            <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[var(--as-text-strong)]">
                  Opacity
                </span>
                <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
                  {Math.round(opacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.2}
                max={1}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="mt-1.5 w-full"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] px-3 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase text-[var(--as-text-faint)]">
                Sticker Badge:
              </span>
              {BACKDROPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectBackdrop(item.id)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] cursor-pointer ${
                    backdrop === item.id
                      ? "bg-[var(--as-surface)] font-medium text-[var(--as-text-strong)] shadow-xs"
                      : "text-[var(--as-text-faint)] hover:text-[var(--as-text-strong)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {backdrop !== "none" && (
              <label className="inline-flex items-center gap-1.5 text-[11px] text-[var(--as-text-strong)] cursor-pointer">
                <span>Fill</span>
                <input
                  type="color"
                  value={backdropColor}
                  onChange={(e) => setBackdropColor(e.target.value)}
                  aria-label="Sticker badge fill color"
                  className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
            )}
          </div>
        </div>

        {/* 4. Target Layer & Motion Rig */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
              04 // Motion Target &amp; Rig
            </span>
            <span className="font-mono text-[10px] text-[var(--as-text-faint)]">
              viewBox: {asset.viewBox}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTargetLayer("all")}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                resolvedTargetLayer === "all"
                  ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                  : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
              }`}
            >
              Whole SVG
            </button>
            <button
              type="button"
              onClick={() => setTargetLayer("stagger")}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                resolvedTargetLayer === "stagger"
                  ? "border-transparent bg-[var(--as-accent)] text-white"
                  : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
              }`}
            >
              Stagger Parts
            </button>
            {asset.layers.map((layer) => {
              const active = resolvedTargetLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setTargetLayer(layer.id)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? "border-transparent bg-[var(--as-accent)] text-white"
                      : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                  }`}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CUSTOM_MOTIONS.map((item) => {
              const active = motion === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMotion(item.id);
                    setDurationMs(item.durationMs);
                    setReplayKey((k) => k + 1);
                  }}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] text-[var(--as-text-strong)]"
                      : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)] hover:bg-[var(--as-chrome)]"
                  }`}
                >
                  <div className="text-xs font-medium">{item.label}</div>
                  <div className="truncate font-mono text-[10px] text-[var(--as-text-faint)]">
                    {item.hint}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--as-text-strong)]">
                  Cycle Duration
                </span>
                <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
                  {durationMs}ms
                </span>
              </div>
              <input
                type="range"
                min={400}
                max={3600}
                step={100}
                value={durationMs}
                onChange={(e) => setDurationMs(Number(e.target.value))}
                className="mt-2 w-full"
              />
            </label>

            <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-3">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--as-text-strong)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={glowEnabled}
                  onChange={(e) => setGlowEnabled(e.target.checked)}
                />
                <span>Aura Glow</span>
              </label>
              <input
                type="color"
                value={glowColor}
                disabled={!glowEnabled}
                onChange={(e) => setGlowColor(e.target.value)}
                aria-label="Aura glow color"
                className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent p-0 disabled:opacity-40"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Stage, Playback & Code Export */}
      <div
        className="overflow-hidden rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)]"
        style={{ boxShadow: "var(--as-shadow-ground)" }}
      >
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

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
              <div className="flex items-center gap-1 rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-1">
                {(
                  [
                    { id: "tsx", label: "TSX Component" },
                    { id: "svg", label: "Animated SVG" },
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
                target:{" "}
                {resolvedTargetLayer === "all"
                  ? "whole svg"
                  : resolvedTargetLayer === "stagger"
                    ? "stagger layers"
                    : resolvedTargetLayer}
              </span>
            </div>

            <div className="max-h-52 overflow-auto rounded-lg border border-[var(--as-line)] bg-[var(--as-well)]">
              <pre className="p-3 font-mono text-[11px] leading-5 text-[var(--as-text-strong)]">
                <code>
                  {asset.valid
                    ? activeSnippet
                    : "// Fix SVG input above to generate export code."}
                </code>
              </pre>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <CopyButton
                text={activeSnippet}
                label={exportTab === "tsx" ? "Copy TSX" : "Copy SVG"}
                variant="primary"
              />
              <button
                type="button"
                disabled={!asset.valid}
                onClick={() =>
                  downloadTextFile(
                    `${stickerId}.svg`,
                    standaloneSvg,
                    "image/svg+xml"
                  )
                }
                className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-3 text-xs font-medium text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] disabled:opacity-45 cursor-pointer"
              >
                <span className="font-mono text-[11px]">↓</span>
                <span>Download .svg</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
