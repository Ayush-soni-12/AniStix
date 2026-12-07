"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  BlueHalftone,
  blueHalftoneSrc,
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
  webpSrc?: string;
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
  { id: "blue-halftone", name: "Blue Halftone", componentName: "BlueHalftone", category: "reaction", component: BlueHalftone, webpSrc: blueHalftoneSrc },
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
  const [contextMode, setContextMode] = useState<StageContextMode>("studio");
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
    if (activeSticker.webpSrc) return;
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
  }, [activeSticker.id, activeSticker.webpSrc]);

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
          : "bg-as-well as-halftone";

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
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      aria-label="Sticker library and now playing preview"
    >
      {/* Top Filter Pills + Search Pill (Spotify Home Style) */}
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Sticker category filter">
          {categories.map((cat) => {
            const active = activeTag === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTag(cat)}
                className={`inline-flex h-8 items-center rounded-full px-3.5 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  active
                    ? "bg-as-accent text-as-accent-text"
                    : "bg-as-surface text-as-text-strong hover:bg-as-chrome"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search stickers..."
          aria-label="Search stickers"
          className="h-9.5 w-full rounded-full border border-as-line-faint bg-as-surface px-4 text-sm text-as-text-strong placeholder:text-as-text-faint focus:outline-2 focus:outline-offset-1 focus:outline-as-accent sm:w-64"
        />
      </div>

      {/* Quick Picks Compact Horizontal Boxes */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {STICKERS.slice(0, 8).map((sticker) => {
          const Comp = sticker.component;
          const isSelected = activeSticker.id === sticker.id;
          return (
            <button
              key={sticker.id}
              type="button"
              onClick={() => setSelectedId(sticker.id)}
              className={`group flex h-14 items-center gap-3 overflow-hidden rounded-lg pr-3 text-left transition-colors cursor-pointer ${
                isSelected
                  ? "bg-as-raised ring-1 ring-as-accent"
                  : "bg-as-surface hover:bg-as-well"
              }`}
            >
              <div className="flex size-14 shrink-0 items-center justify-center bg-as-well p-1.5">
                <Comp size={40} aria-hidden />
              </div>
              <span className="min-w-0 flex-1 truncate text-xs font-bold text-as-text-strong">
                {sticker.name}
              </span>
              {isSelected && (
                <span className="font-mono text-xs font-bold text-as-accent" aria-hidden="true">
                  |||
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Trending Stickers Grid + Now Playing Card */}
      <div className="mt-8">
        <h2 className="text-xl font-extrabold tracking-tight text-as-text-strong sm:text-2xl">
          Trending stickers for you
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          {/* Album-style Sticker Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
            {filteredStickers.map((sticker) => {
              const Comp = sticker.component;
              const isSelected = activeSticker.id === sticker.id;
              return (
                <button
                  key={sticker.id}
                  type="button"
                  onClick={() => setSelectedId(sticker.id)}
                  className={`group flex flex-col rounded-xl p-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-as-raised ring-2 ring-as-accent"
                      : "bg-as-surface hover:bg-as-well"
                  }`}
                >
                  <div className="relative flex h-40 w-full items-center justify-center rounded-lg bg-as-well p-4">
                    <Comp size={112} aria-hidden />
                    <span
                      aria-hidden="true"
                      className={`absolute right-2.5 bottom-2.5 inline-flex size-10 items-center justify-center rounded-full bg-as-accent text-xs font-bold text-as-accent-text shadow-md transition-all ${
                        isSelected
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
                      }`}
                    >
                      ▶
                    </span>
                  </div>
                  <div className="mt-3 min-w-0">
                    <div className="truncate text-sm font-bold text-as-text-strong">
                      {sticker.name}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-xs text-as-text-faint">
                      Sticker · {sticker.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Now Playing Inspector */}
          <div className="rounded-2xl border border-as-line-faint bg-as-surface overflow-hidden shadow-lg">
            <div className="flex items-center justify-between border-b border-as-line-faint bg-as-chrome px-4 py-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong">
                ● Now Playing
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {CONTEXT_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setContextMode(mode.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      contextMode === mode.id
                        ? "bg-as-accent text-as-accent-text"
                        : "text-as-text hover:bg-as-surface"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={`flex min-h-72 items-center justify-center p-6 transition-colors ${stageGroundClass}`}>
              {isMockupContext ? (
                <FauxUiMockup mode={contextMode} stickerNode={stickerElement} />
              ) : (
                stickerElement
              )}
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-as-well p-1">
                    <ActiveComponent size={32} aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-as-text-strong">
                      {activeSticker.name}
                    </h3>
                    <p className="font-mono text-xs text-as-text-faint">
                      &lt;{activeSticker.componentName} /&gt;
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-as-well px-3 py-1 text-xs font-semibold text-as-text-strong">
                  {activeSticker.category}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 rounded-xl bg-as-well p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-as-text-strong">Size</span>
                    <span className="font-mono text-xs text-as-text-faint">{size}px</span>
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

                <label className="flex flex-col gap-1.5 rounded-xl bg-as-well p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-as-text-strong">Tempo</span>
                    <span className="font-mono text-xs text-as-text-faint">{speed.toFixed(2)}x</span>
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

              <div className="overflow-hidden rounded-xl bg-as-well">
                <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-5 text-as-text-strong">
                  <code>{tsxSnippet}</code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <CopyButton
                  text={tsxSnippet}
                  label="Copy TSX"
                  variant="primary"
                  className="rounded-full px-5 font-bold"
                />
                {!activeSticker.webpSrc && (
                  <CopyButton
                    text={svgSnippet}
                    label="Copy SVG"
                    className="rounded-full px-4"
                  />
                )}
                <a
                  href={activeSticker.webpSrc ?? `/stickers/${activeSticker.id}.svg`}
                  download={`${activeSticker.id}.${activeSticker.webpSrc ? "webp" : "svg"}`}
                  className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full border border-as-line bg-as-surface px-4 text-xs font-medium text-as-text-strong hover:bg-as-chrome"
                >
                  <span>↓ Download {activeSticker.webpSrc ? "WebP" : "SVG"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
