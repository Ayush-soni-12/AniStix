"use client";

import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  Arcane,
  BestLife,
  GitBotError,
  GitBotLove,
  GitBotWave,
  HelpingTheWeak,
  Huh,
  Jinx,
  Kiri,
  LiveOrDie,
  MyEnemiesAreMany,
  Nah,
  NahLarp,
  Nyx,
  Seraph,
  Snap,
  StrawHat,
  Vex,
  Wraith,
  type StickerProps,
} from "anistix";
import { CopyButton } from "./CopyButton";

type StageBackground = "paper" | "studio" | "grid";

type StickerPack = "git-bot" | "arcane" | "jinx" | "halftone" | "logos" | "punchlines";

interface StickerItem {
  id: string;
  name: string;
  componentName: string;
  category: string;
  pack: StickerPack;
  isSvg?: boolean;
  component: ComponentType<StickerProps>;
}

const STICKERS: StickerItem[] = [
  { id: "arcane", name: "Arcane", componentName: "Arcane", category: "character", pack: "arcane", isSvg: false, component: Arcane },
  { id: "jinx", name: "Jinx", componentName: "Jinx", category: "character", pack: "jinx", isSvg: false, component: Jinx },
  { id: "vex", name: "Vex", componentName: "Vex", category: "character", pack: "halftone", isSvg: false, component: Vex },
  { id: "nyx", name: "Nyx", componentName: "Nyx", category: "character", pack: "halftone", isSvg: false, component: Nyx },
  { id: "snap", name: "Snap", componentName: "Snap", category: "reaction", pack: "halftone", isSvg: false, component: Snap },
  { id: "kiri", name: "Kiri", componentName: "Kiri", category: "character", pack: "halftone", isSvg: false, component: Kiri },
  { id: "wraith", name: "Wraith", componentName: "Wraith", category: "character", pack: "halftone", isSvg: false, component: Wraith },
  { id: "seraph", name: "Seraph", componentName: "Seraph", category: "character", pack: "halftone", isSvg: false, component: Seraph },
  { id: "nah", name: "Nah", componentName: "Nah", category: "punchline", pack: "punchlines", isSvg: false, component: Nah },
  { id: "live-or-die", name: "Live or Die", componentName: "LiveOrDie", category: "punchline", pack: "punchlines", isSvg: true, component: LiveOrDie },
  { id: "helping-the-weak", name: "Helping the Weak", componentName: "HelpingTheWeak", category: "punchline", pack: "punchlines", isSvg: true, component: HelpingTheWeak },
  { id: "best-life", name: "Best Life", componentName: "BestLife", category: "punchline", pack: "punchlines", isSvg: true, component: BestLife },
  { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", category: "punchline", pack: "punchlines", isSvg: true, component: NahLarp },
  { id: "huh", name: "HUH?", componentName: "Huh", category: "punchline", pack: "punchlines", isSvg: true, component: Huh },
  { id: "my-enemies-are-many", name: "Napoleon Quote", componentName: "MyEnemiesAreMany", category: "punchline", pack: "punchlines", isSvg: true, component: MyEnemiesAreMany },
  { id: "straw-hat", name: "Straw Hat", componentName: "StrawHat", category: "logo", pack: "logos", isSvg: false, component: StrawHat },
  { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", category: "welcome", pack: "git-bot", isSvg: true, component: GitBotWave },
  { id: "gitbot-error", name: "Git Bot Error", componentName: "GitBotError", category: "error", pack: "git-bot", isSvg: true, component: GitBotError },
  { id: "gitbot-love", name: "Git Bot Love", componentName: "GitBotLove", category: "reaction", pack: "git-bot", isSvg: true, component: GitBotLove },
];

const PACKS: Array<{ id: "all" | StickerPack; label: string }> = [
  { id: "all", label: "All" },
  { id: "arcane", label: "Arcane" },
  { id: "jinx", label: "Jinx" },
  { id: "halftone", label: "Halftone" },
  { id: "logos", label: "Logos" },
  { id: "punchlines", label: "Punchlines" },
  { id: "git-bot", label: "Git Bot" },
];

const STAGE_BACKGROUNDS: Array<{ id: StageBackground; label: string }> = [
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
  { id: "grid", label: "Grid" },
];

export function StickerWorkbench() {
  const [search, setSearch] = useState("");
  const [activePack, setActivePack] = useState<"all" | StickerPack>("all");
  const [selectedId, setSelectedId] = useState<string>(STICKERS[0].id);
  const [size, setSize] = useState(148);
  const [speed, setSpeed] = useState(1);
  const [stageBg, setStageBg] = useState<StageBackground>("studio");
  const [svgSnippet, setSvgSnippet] = useState("");

  const filteredStickers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STICKERS.filter((s) => {
      if (activePack !== "all" && s.pack !== activePack) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.componentName.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.pack.toLowerCase().includes(q)
      );
    });
  }, [search, activePack]);

  const packSections = useMemo(
    () =>
      PACKS.filter((pack): pack is { id: StickerPack; label: string } => pack.id !== "all")
        .map((pack) => ({
          ...pack,
          items: filteredStickers.filter((s) => s.pack === pack.id),
        }))
        .filter((section) => section.items.length > 0),
    [filteredStickers]
  );

  const activeSticker =
    STICKERS.find((s) => s.id === selectedId) ?? STICKERS[0];

  useEffect(() => {
    if (!activeSticker.isSvg) return;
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
  }, [activeSticker.id, activeSticker.isSvg]);

  const displayedSvg = activeSticker.isSvg ? svgSnippet : "";

  const tsxSnippet = `import { ${activeSticker.componentName} } from "anistix";\n\n<${activeSticker.componentName} size={${size}} />`;

  const stageGroundClass =
    stageBg === "paper"
      ? "as-ground-paper"
      : stageBg === "studio"
        ? "as-ground-studio"
        : "as-checkerboard";

  const ActiveComponent = activeSticker.component;
  const stickerElement = (
    <ActiveComponent
      size={size}
      aria-label={activeSticker.name}
      style={{ "--stix-speed": String(speed) } as React.CSSProperties}
    />
  );

  function renderCard(sticker: StickerItem) {
    const Comp = sticker.component;
    const isSelected = activeSticker.id === sticker.id;
    return (
      <button
        key={sticker.id}
        type="button"
        onClick={() => setSelectedId(sticker.id)}
        className={`group flex flex-col rounded-xl p-3 text-left cursor-pointer ${
          isSelected
            ? "bg-as-raised ring-2 ring-as-accent"
            : "bg-as-surface hover:bg-as-well"
        }`}
      >
        <div className="relative flex h-40 w-full items-center justify-center rounded-lg bg-as-well p-4">
          <Comp size={112} aria-hidden />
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
  }

  return (
    <section
      id="workbench"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      aria-label="Sticker library and preview"
    >
      {/* Top Filter Pills + Search Pill */}
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Sticker pack filter">
          {PACKS.map((pack) => {
            const active = activePack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePack(pack.id)}
                className={`inline-flex h-8 items-center rounded-full px-4 text-xs font-semibold cursor-pointer ${
                  active
                    ? "bg-as-accent text-as-accent-text"
                    : "bg-as-surface text-as-text-strong hover:bg-as-chrome"
                }`}
              >
                {pack.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-as-text-faint"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stickers..."
            aria-label="Search stickers"
            className="h-9.5 w-full rounded-full border border-as-line-faint bg-as-surface pl-10 pr-4 text-sm text-as-text-strong placeholder:text-as-text-faint focus:outline-2 focus:outline-offset-1 focus:outline-as-accent"
          />
        </div>
      </div>

      {/* Pack Sections + Preview Card */}
      <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        <div className="space-y-8">
          {packSections.map((section) => (
            <div key={section.id}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold tracking-tight text-as-text-strong sm:text-2xl">
                  {section.label}
                </h2>
                <span className="font-mono text-xs text-as-text-faint">
                  {section.items.length}{" "}
                  {section.items.length === 1 ? "sticker" : "stickers"}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
                {section.items.map(renderCard)}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Sticker Preview */}
        <div className="sticky top-20 rounded-2xl border border-as-line-faint bg-as-surface overflow-hidden shadow-lg">
          <div className="flex items-center justify-between gap-3 border-b border-as-line-faint bg-as-chrome px-4 py-3">
            <span className="whitespace-nowrap font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong">
              Sticker Preview
            </span>
            <div className="flex items-center gap-1">
              {STAGE_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => setStageBg(bg.id)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer ${
                    stageBg === bg.id
                      ? "bg-as-accent text-as-accent-text"
                      : "text-as-text hover:bg-as-surface"
                  }`}
                >
                  {bg.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`flex min-h-72 items-center justify-center p-6 ${stageGroundClass}`}>
            {stickerElement}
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
                {PACKS.find((pack) => pack.id === activeSticker.pack)?.label}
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
              {displayedSvg && (
                <CopyButton
                  text={displayedSvg}
                  label="Copy SVG"
                  className="rounded-full px-4"
                />
              )}
              {activeSticker.isSvg && (
                <a
                  href={`/stickers/${activeSticker.id}.svg`}
                  download={`${activeSticker.id}.svg`}
                  className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full border border-as-line bg-as-surface px-4 text-xs font-medium text-as-text-strong hover:bg-as-chrome"
                >
                  <span>↓ Download SVG</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
