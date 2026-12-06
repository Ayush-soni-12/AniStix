"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  NekoCoding,
  NekoCoffee,
  NekoCompiling,
  NekoDebug,
  NekoEmpty,
  NekoError,
  NekoLock,
  NekoLove,
  NekoSuccess,
  NekoWave,
  type ReducedMotionMode,
  type StickerMeta,
  type StickerPackMeta,
  type StickerProps,
  type StickerTrigger,
} from "anistix";
import { CopyButton } from "./CopyButton";
import { FauxUiMockup, type StageContextMode } from "./FauxUiMockups";

const STICKER_COMPONENTS: Record<string, ComponentType<StickerProps>> = {
  "neko-wave": NekoWave,
  "neko-coding": NekoCoding,
  "neko-compiling": NekoCompiling,
  "neko-success": NekoSuccess,
  "neko-error": NekoError,
  "neko-debug": NekoDebug,
  "neko-coffee": NekoCoffee,
  "neko-lock": NekoLock,
  "neko-empty": NekoEmpty,
  "neko-love": NekoLove,
};

interface StickerWorkbenchProps {
  stickers: StickerMeta[];
  packs: StickerPackMeta[];
}

const ALL_TAGS = [
  "all",
  "welcome",
  "loading",
  "action",
  "search",
  "idle",
  "security",
  "success",
  "empty-state",
  "error",
  "reaction",
] as const;

const CATEGORY_TAGS = new Set<string>(ALL_TAGS.slice(1));

function getPrimaryCategory(sticker: StickerMeta): string {
  return (
    sticker.tags.find((t) => CATEGORY_TAGS.has(t)) ??
    sticker.tags[0] ??
    "action"
  );
}

const TRIGGERS: StickerTrigger[] = ["loop", "hover", "click", "mount", "inView"];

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

export function StickerWorkbench({ stickers, packs }: StickerWorkbenchProps) {
  const [activePack, setActivePack] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string>("all");
  const [gridLivePlay, setGridLivePlay] = useState(true);
  const [selectedId, setSelectedId] = useState<string>(
    stickers[0]?.id ?? "neko-wave"
  );

  // Playground state
  const [size, setSize] = useState(148);
  const [speed, setSpeed] = useState(1);
  const [trigger, setTrigger] = useState<StickerTrigger>("loop");
  const [loop, setLoop] = useState(true);
  const [reducedMotion, setReducedMotion] =
    useState<ReducedMotionMode>("auto");
  const [contextMode, setContextMode] = useState<StageContextMode>("paper");
  const [presetId, setPresetId] = useState<string>("default");
  const [replayKey, setReplayKey] = useState(0);

  const packAndSearchStickers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stickers.filter((s) => {
      if (activePack !== "all" && s.pack !== activePack) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.mascot.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [stickers, activePack, search]);

  const tagCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: packAndSearchStickers.length,
    };
    for (const s of packAndSearchStickers) {
      const category = getPrimaryCategory(s);
      counts[category] = (counts[category] ?? 0) + 1;
    }
    return counts;
  }, [packAndSearchStickers]);

  const filteredStickers = useMemo(() => {
    if (activeTag === "all") return packAndSearchStickers;
    return packAndSearchStickers.filter(
      (s) => getPrimaryCategory(s) === activeTag
    );
  }, [packAndSearchStickers, activeTag]);

  const activeSticker =
    stickers.find((s) => s.id === selectedId) ?? stickers[0];

  const activePreset =
    activeSticker?.palettePresets.find((p) => p.id === presetId) ??
    activeSticker?.palettePresets[0];

  const ActiveComponent = activeSticker
    ? STICKER_COMPONENTS[activeSticker.id]
    : undefined;

  const selectedPackIndex = packs.findIndex((p) => p.id === activePack);
  const packInfo = selectedPackIndex >= 0 ? packs[selectedPackIndex] : undefined;

  function handleSelectPack(packId: string) {
    setActivePack(packId);
    if (packId !== "all") {
      if (activeTag !== "all") {
        const hasMatchInPack = stickers.some(
          (s) => s.pack === packId && getPrimaryCategory(s) === activeTag
        );
        if (!hasMatchInPack) {
          setActiveTag("all");
        }
      }
      const current = stickers.find((s) => s.id === selectedId);
      if (!current || current.pack !== packId) {
        const firstInPack = stickers.find((s) => s.pack === packId);
        if (firstInPack) {
          selectSticker(firstInPack);
        }
      }
    }
  }

  function selectSticker(sticker: StickerMeta) {
    setSelectedId(sticker.id);
    setPresetId(sticker.palettePresets[0]?.id ?? "default");
    setReplayKey((k) => k + 1);
  }

  function buildTsxSnippet(): string {
    if (!activeSticker) return "";
    const props: string[] = [`size={${size}}`];
    if (speed !== 1) props.push(`speed={${speed}}`);
    props.push(`trigger="${trigger}"`);
    if (trigger !== "loop" && loop) props.push(`loop`);
    if (trigger === "loop" && !loop) props.push(`loop={false}`);
    if (reducedMotion !== "auto") {
      props.push(`reducedMotion="${reducedMotion}"`);
    }
    if (activePreset && activePreset.id !== "default") {
      props.push(`palette={${JSON.stringify(activePreset.tokens)}}`);
    }
    props.push(`label="${activeSticker.name}"`);

    return `import { ${activeSticker.componentName} } from "anistix";\n\n<${activeSticker.componentName} ${props.join(" ")} />`;
  }

  const tsxSnippet = buildTsxSnippet();
  const [svgSnippet, setSvgSnippet] = useState("");

  useEffect(() => {
    if (!activeSticker) return;
    let cancelled = false;
    fetch(`/stickers/${activeSticker.id}.svg`)
      .then((res) => (res.ok ? res.text() : ""))
      .then((text) => {
        if (!cancelled) setSvgSnippet(text);
      })
      .catch(() => {
        if (!cancelled) setSvgSnippet("");
      });
    return () => {
      cancelled = true;
    };
  }, [activeSticker]);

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
          : "bg-(--as-well) as-halftone";

  const stickerElement = ActiveComponent ? (
    <ActiveComponent
      size={isMockupContext ? effectiveMockupSize : size}
      speed={speed}
      trigger={trigger}
      loop={loop}
      reducedMotion={reducedMotion}
      palette={activePreset?.tokens}
      replayKey={replayKey}
      label={activeSticker.name}
    />
  ) : null;

  return (
    <section
      id="workbench"
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14"
    >
      {/* Section header */}
      <div className="flex flex-col gap-4 border-b border-(--as-line) pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-(--as-line) bg-(--as-surface) px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-(--as-text-faint)">
            <span
              className="size-1.5 rounded-full bg-(--as-accent)"
              aria-hidden="true"
            />
            {packInfo
              ? `Pack 0${selectedPackIndex + 1} // ${packInfo.world}`
              : `${packs.length} Packs // anime · sci-fi · gaming`}
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--as-text-strong) sm:text-3xl">
            {packInfo ? packInfo.name : "Original Mascot Packs"}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-(--as-text)">
            {packInfo
              ? packInfo.tagline
              : "Browse the NekoDev anime sticker pack — coding, compiling, debugging, coffee breaks, and build results."}
          </p>
        </div>

        {/* Grid playback toggle + Search */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stickers..."
              aria-label="Search stickers"
              className="h-8.5 w-48 rounded-md border border-(--as-line) bg-(--as-surface) px-3 text-xs text-(--as-text-strong) placeholder:text-(--as-text-faint) focus:outline-2 focus:outline-offset-1 focus:outline-(--as-accent) sm:w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => setGridLivePlay((v) => !v)}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-(--as-line) bg-(--as-surface) px-3 text-xs font-medium text-(--as-text-strong) hover:bg-(--as-chrome) cursor-pointer"
          >
            <span
              className={`size-2 rounded-full ${
                gridLivePlay ? "bg-emerald-500" : "bg-(--as-text-faint)"
              }`}
              aria-hidden="true"
            />
            <span>Grid: {gridLivePlay ? "Live" : "Hover"}</span>
          </button>
        </div>
      </div>

      {/* Multi-Pack Switcher */}
      <div
        className="mt-4 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter by character pack"
      >
        <button
          type="button"
          onClick={() => handleSelectPack("all")}
          className={`h-8 rounded-lg border px-3 font-mono text-xs transition-colors cursor-pointer ${
            activePack === "all"
              ? "border-transparent bg-(--as-accent) text-white"
              : "border-(--as-line) bg-(--as-surface) text-(--as-text-strong) hover:bg-(--as-chrome)"
          }`}
        >
          All Packs ({stickers.length})
        </button>
        {packs.map((pack) => {
          const active = activePack === pack.id;
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => handleSelectPack(pack.id)}
              className={`h-8 rounded-lg border px-3 font-mono text-xs transition-colors cursor-pointer ${
                active
                  ? "border-transparent bg-(--as-accent) text-white"
                  : "border-(--as-line) bg-(--as-surface) text-(--as-text-strong) hover:bg-(--as-chrome)"
              }`}
            >
              {pack.mascot} ({pack.stickerIds.length})
            </button>
          );
        })}
      </div>

      {/* Tag Filter Bar */}
      <div
        className="mt-4 flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label="Filter stickers by primary UI state"
      >
        {ALL_TAGS.map((tag) => {
          const active = activeTag === tag;
          const count = tagCounts[tag] ?? 0;
          const disabled = count === 0 && !active;
          return (
            <button
              key={tag}
              type="button"
              disabled={disabled}
              onClick={() => setActiveTag(tag)}
              className={`inline-flex h-7 items-center gap-1 rounded-full border px-3 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                active
                  ? "border-transparent bg-(--as-text-strong) text-(--as-surface) cursor-pointer"
                  : disabled
                    ? "border-(--as-line-faint) bg-(--as-surface) text-(--as-text-faint) opacity-45 cursor-not-allowed"
                    : "border-(--as-line) bg-(--as-surface) text-(--as-text) hover:bg-(--as-chrome) cursor-pointer"
              }`}
            >
              <span>{tag}</span>
              <span className="opacity-65">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Two-Column Pack Grid + Playground Workbench */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        {/* Left: Sticker Grid */}
        <div>
          {filteredStickers.length === 0 ? (
            <div className="flex min-h-65 flex-col items-center justify-center rounded-xl border border-dashed border-(--as-line) bg-(--as-surface) p-6 text-center">
              <p className="text-sm font-medium text-(--as-text-strong)">
                No stickers match &quot;{search || activeTag}&quot;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveTag("all");
                  setActivePack("all");
                }}
                className="mt-3 rounded-md border border-(--as-line) bg-(--as-well) px-3 py-1.5 text-xs font-medium text-(--as-text-strong) cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-2">
              {filteredStickers.map((sticker) => {
                const Comp = STICKER_COMPONENTS[sticker.id];
                const isSelected = activeSticker?.id === sticker.id;
                const primaryCategory = getPrimaryCategory(sticker);
                return (
                  <button
                    key={sticker.id}
                    type="button"
                    onClick={() => selectSticker(sticker)}
                    className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-(--as-accent) bg-(--as-surface) ring-2 ring-(--as-accent-soft)"
                        : "border-(--as-line) bg-(--as-surface) hover:border-(--as-text-faint)"
                    }`}
                    style={{ boxShadow: "var(--as-shadow-ground)" }}
                  >
                    <div className="flex h-[156px] w-full items-center justify-center bg-(--as-well) p-4">
                      {Comp && (
                        <Comp
                          size={112}
                          trigger={gridLivePlay ? "loop" : "hover"}
                          decorative
                        />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-(--as-line-faint) px-3.5 py-2.5">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-(--as-text-strong)">
                          {sticker.name}
                        </div>
                        <div className="truncate font-mono text-[11px] text-(--as-text-faint)">
                          &lt;{sticker.componentName} /&gt;
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                          isSelected
                            ? "bg-(--as-accent) text-white"
                            : "bg-(--as-well) text-(--as-text-faint)"
                        }`}
                      >
                        {primaryCategory}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Interactive Playground */}
        {activeSticker && (
          <div
            className="rounded-[14px] border border-(--as-line) bg-(--as-surface) overflow-hidden"
            style={{ boxShadow: "var(--as-shadow-ground)" }}
          >
            {/* Playground Top Bar: Ground / UI Context Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--as-line-faint) bg-(--as-chrome) px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-1">
                {CONTEXT_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setContextMode(mode.id)}
                    className={`rounded px-2 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      contextMode === mode.id
                        ? "bg-(--as-text-strong) text-(--as-surface)"
                        : "text-(--as-text) hover:bg-(--as-surface)"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="rounded border border-(--as-line) bg-(--as-surface) px-2.5 py-1 font-mono text-[11px] text-(--as-text-strong) hover:bg-(--as-well) cursor-pointer"
              >
                ↻ Replay
              </button>
            </div>

            {/* Stage Preview Canvas */}
            <div
              className={`flex min-h-[300px] items-center justify-center p-6 transition-colors ${stageGroundClass}`}
            >
              {isMockupContext ? (
                <FauxUiMockup
                  mode={contextMode}
                  stickerNode={stickerElement}
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3">
                  {stickerElement}
                  {trigger === "hover" && (
                    <span className="rounded-full border border-(--as-line) bg-(--as-surface)/90 px-2.5 py-0.5 font-mono text-[10px] text-(--as-text-faint)">
                      Hover or focus sticker to animate
                    </span>
                  )}
                  {trigger === "click" && (
                    <span className="rounded-full border border-(--as-line) bg-(--as-surface)/90 px-2.5 py-0.5 font-mono text-[10px] text-(--as-text-faint)">
                      Click sticker to trigger animation
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Controls Panel */}
            <div className="border-t border-(--as-line-faint) p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-(--as-text-strong)">
                    {activeSticker.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-(--as-text)">
                    {activeSticker.description}
                  </p>
                </div>
                <span className="rounded border border-(--as-line) bg-(--as-well) px-2 py-0.5 font-mono text-[10px] text-(--as-text-faint)">
                  {activeSticker.license} · {activeSticker.defaultDurationMs}ms
                </span>
              </div>

              {/* Sliders: Size & Speed */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 rounded-lg border border-(--as-line-faint) bg-(--as-well) p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-(--as-text-strong)">
                      Size
                    </span>
                    <span className="font-mono text-[11px] text-(--as-text-faint)">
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
                  />
                </label>

                <label className="flex flex-col gap-1.5 rounded-lg border border-(--as-line-faint) bg-(--as-well) p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-(--as-text-strong)">
                      Speed
                    </span>
                    <span className="font-mono text-[11px] text-(--as-text-faint)">
                      {speed.toFixed(2)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2}
                    step={0.25}
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                  />
                </label>
              </div>

              {/* Trigger + Loop + Reduced Motion */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 rounded-lg border border-(--as-line) bg-(--as-well) p-1">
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
                          ? "bg-(--as-surface) text-(--as-text-strong) shadow-xs"
                          : "text-(--as-text-faint) hover:text-(--as-text-strong)"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-(--as-text-strong) cursor-pointer">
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
                    className="h-7 rounded-md border border-(--as-line) bg-(--as-surface) px-2 font-mono text-[11px] text-(--as-text-strong)"
                  >
                    <option value="auto">RM: auto</option>
                    <option value="never">RM: force play</option>
                    <option value="always">RM: static frame</option>
                  </select>
                </div>
              </div>

              {/* Palette Presets */}
              {activeSticker.palettePresets.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-(--as-text-faint)">
                    Palette:
                  </span>
                  {activeSticker.palettePresets.map((preset) => {
                    const isCurrent = activePreset?.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setPresetId(preset.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                          isCurrent
                            ? "border-(--as-accent) bg-(--as-accent-soft) text-(--as-text-strong)"
                            : "border-(--as-line) bg-(--as-surface) text-(--as-text) hover:bg-(--as-chrome)"
                        }`}
                      >
                        <span
                          className="size-2.5 rounded-full border border-black/20"
                          style={{ background: preset.tokens.primary }}
                          aria-hidden="true"
                        />
                        <span>{preset.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Generated Code Snippet */}
              <div className="overflow-hidden rounded-lg border border-(--as-line) bg-(--as-well)">
                <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-5 text-(--as-text-strong)">
                  <code>{tsxSnippet}</code>
                </pre>
              </div>

              {/* Export Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton
                  text={tsxSnippet}
                  label="Copy TSX"
                  variant="primary"
                />
                <CopyButton text={svgSnippet} label="Copy SVG" />
                <a
                  href={`/stickers/${activeSticker.id}.svg`}
                  download={`${activeSticker.id}.svg`}
                  className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border border-(--as-line) bg-(--as-surface) px-3 text-xs font-medium text-(--as-text-strong) hover:bg-(--as-chrome)"
                >
                  <span className="font-mono text-[11px]">↓</span>
                  <span>Download SVG</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

