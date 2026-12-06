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
  type StickerProps,
} from "anistix";
import { CopyButton } from "./CopyButton";
import { FauxUiMockup, type StageContextMode } from "./FauxUiMockups";

interface StickerItem {
  id: string;
  name: string;
  componentName: string;
  category: string;
  component: ComponentType<StickerProps>;
}

const STICKERS: StickerItem[] = [
  { id: "neko-wave", name: "NekoDev Wave", componentName: "NekoWave", category: "welcome", component: NekoWave },
  { id: "neko-coding", name: "NekoDev Coding", componentName: "NekoCoding", category: "action", component: NekoCoding },
  { id: "neko-compiling", name: "NekoDev Compiling", componentName: "NekoCompiling", category: "loading", component: NekoCompiling },
  { id: "neko-success", name: "NekoDev Success", componentName: "NekoSuccess", category: "success", component: NekoSuccess },
  { id: "neko-error", name: "NekoDev Error", componentName: "NekoError", category: "error", component: NekoError },
  { id: "neko-debug", name: "NekoDev Debug", componentName: "NekoDebug", category: "search", component: NekoDebug },
  { id: "neko-coffee", name: "NekoDev Coffee", componentName: "NekoCoffee", category: "idle", component: NekoCoffee },
  { id: "neko-lock", name: "NekoDev Lock", componentName: "NekoLock", category: "security", component: NekoLock },
  { id: "neko-empty", name: "NekoDev Empty Box", componentName: "NekoEmpty", category: "empty-state", component: NekoEmpty },
  { id: "neko-love", name: "NekoDev Love", componentName: "NekoLove", category: "reaction", component: NekoLove },
];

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

export function StickerWorkbench() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(STICKERS[0].id);
  const [size, setSize] = useState(148);
  const [speed, setSpeed] = useState(1);
  const [contextMode, setContextMode] = useState<StageContextMode>("paper");
  const [svgSnippet, setSvgSnippet] = useState("");

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(STICKERS.map((s) => s.category)))],
    []
  );

  const filteredStickers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STICKERS.filter((s) => {
      if (activeTag !== "all" && s.category !== activeTag) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.componentName.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [search, activeTag]);

  const activeSticker =
    STICKERS.find((s) => s.id === selectedId) ?? STICKERS[0];

  useEffect(() => {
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
  }, [activeSticker.id]);

  const tsxSnippet = `import { ${activeSticker.componentName} } from "anistix";\n\n<${activeSticker.componentName} size={${size}} />`;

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

  const ActiveComponent = activeSticker.component;
  const stickerElement = (
    <ActiveComponent
      size={isMockupContext ? effectiveMockupSize : size}
      aria-label={activeSticker.name}
      style={{ "--stix-speed": String(speed) } as React.CSSProperties}
    />
  );

  return (
    <section
      id="workbench"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      aria-label="Sticker catalog and playground"
    >
      <div className="flex flex-col gap-4 border-b border-(--as-line) pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-(--as-line) bg-(--as-surface) px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-(--as-text-faint)">
            <span className="size-1.5 rounded-full bg-(--as-accent)" aria-hidden="true" />
            NekoDev Pack // {STICKERS.length} Stickers
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-(--as-text-strong) sm:text-3xl">
            NekoDev // Cat Dev
          </h2>
          <p className="mt-1 max-w-xl text-sm text-(--as-text)">
            Drop-in anime stickers for React. Install <code className="font-mono">anistix</code> and use any component.
          </p>
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search stickers..."
          aria-label="Search stickers"
          className="h-8.5 w-48 rounded-md border border-(--as-line) bg-(--as-surface) px-3 text-xs text-(--as-text-strong) placeholder:text-(--as-text-faint) focus:outline-2 focus:outline-offset-1 focus:outline-(--as-accent) sm:w-56"
        />
      </div>

      {/* Category Filter */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Sticker category filter">
        {categories.map((cat) => {
          const active = activeTag === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTag(cat)}
              className={`inline-flex h-7 items-center rounded-full border px-3 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                active
                  ? "border-transparent bg-(--as-text-strong) text-(--as-surface)"
                  : "border-(--as-line) bg-(--as-surface) text-(--as-text) hover:bg-(--as-chrome)"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Two-Column Grid + Playground */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-2">
          {filteredStickers.map((sticker) => {
            const Comp = sticker.component;
            const isSelected = activeSticker.id === sticker.id;
            return (
              <button
                key={sticker.id}
                type="button"
                onClick={() => setSelectedId(sticker.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-(--as-accent) bg-(--as-surface) ring-2 ring-(--as-accent-soft)"
                    : "border-(--as-line) bg-(--as-surface) hover:border-(--as-text-faint)"
                }`}
                style={{ boxShadow: "var(--as-shadow-ground)" }}
              >
                <div className="flex h-39 w-full items-center justify-center bg-(--as-well) p-4">
                  <Comp size={112} aria-hidden />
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
                    {sticker.category}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Preview & Copy */}
        <div
          className="rounded-[14px] border border-(--as-line) bg-(--as-surface) overflow-hidden"
          style={{ boxShadow: "var(--as-shadow-ground)" }}
        >
          <div className="flex flex-wrap items-center gap-1 border-b border-(--as-line-faint) bg-(--as-chrome) px-4 py-2.5">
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

          <div className={`flex min-h-75 items-center justify-center p-6 transition-colors ${stageGroundClass}`}>
            {isMockupContext ? (
              <FauxUiMockup mode={contextMode} stickerNode={stickerElement} />
            ) : (
              stickerElement
            )}
          </div>

          <div className="border-t border-(--as-line-faint) p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 rounded-lg border border-(--as-line-faint) bg-(--as-well) p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-(--as-text-strong)">Size</span>
                  <span className="font-mono text-[11px] text-(--as-text-faint)">{size}px</span>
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
                  <span className="font-medium text-(--as-text-strong)">Speed</span>
                  <span className="font-mono text-[11px] text-(--as-text-faint)">{speed.toFixed(2)}x</span>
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

            <div className="overflow-hidden rounded-lg border border-(--as-line) bg-(--as-well)">
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-5 text-(--as-text-strong)">
                <code>{tsxSnippet}</code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={tsxSnippet} label="Copy TSX" variant="primary" />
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
      </div>
    </section>
  );
}
