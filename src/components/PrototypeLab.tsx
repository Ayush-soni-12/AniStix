"use client";

import { useState } from "react";
import type { StickerTrigger } from "@anistix/core";
import {
  AnimeFlameSticker,
  buildFlameSvgMarkup,
  FLAME_PALETTES,
} from "./AnimeFlameSticker";
import { CopyButton } from "./CopyButton";
import {
  ModularGokuRigSticker,
  type GokuArms,
  type GokuEyes,
  type GokuForm,
  type GokuFx,
  type GokuMouth,
} from "./ModularGokuRigSticker";
import {
  ModularLightRigSticker,
  type RigV2Arms,
  type RigV2Eyes,
  type RigV2Fx,
  type RigV2Mouth,
} from "./ModularLightRigSticker";
import {
  ModularSukunaRigSticker,
  type SukunaEyes,
  type SukunaFx,
  type SukunaMouth,
  type SukunaStance,
} from "./ModularSukunaRigSticker";

const GOKU_PRESETS: Array<{
  name: string;
  form: GokuForm;
  eyes: GokuEyes;
  mouth: GokuMouth;
  arms: GokuArms;
  fx: GokuFx;
  autoBlink: boolean;
  showLightning: boolean;
  themeId: string;
}> = [
  {
    name: "Super Saiyan Power-Up",
    form: "ssj",
    eyes: "ssj",
    mouth: "grit",
    arms: "powerup",
    fx: "flame",
    autoBlink: false,
    showLightning: true,
    themeId: "gold",
  },
  {
    name: "Kamehameha Charge",
    form: "base",
    eyes: "glare",
    mouth: "grit",
    arms: "powerup",
    fx: "kamehameha",
    autoBlink: false,
    showLightning: false,
    themeId: "cyan",
  },
  {
    name: "Kaioken Crimson",
    form: "base",
    eyes: "angry",
    mouth: "grit",
    arms: "powerup",
    fx: "flame",
    autoBlink: false,
    showLightning: true,
    themeId: "crimson",
  },
  {
    name: "Cheerful Goku",
    form: "base",
    eyes: "calm",
    mouth: "grin",
    arms: "idle",
    fx: "none",
    autoBlink: true,
    showLightning: false,
    themeId: "gold",
  },
];

const LIGHT_PRESETS: Array<{
  name: string;
  eyes: RigV2Eyes;
  mouth: RigV2Mouth;
  arms: RigV2Arms;
  fx: RigV2Fx;
}> = [
  { name: "Kira Writing", eyes: "calm", mouth: "smirk", arms: "writing", fx: "writing" },
  { name: "Evil Laugh", eyes: "angry", mouth: "laugh", arms: "idle", fx: "lightning" },
  { name: "Cornered Shock", eyes: "shock", mouth: "tense", arms: "idle", fx: "shock" },
  { name: "Silent Plan", eyes: "angry", mouth: "smirk", arms: "idle", fx: "menacing" },
];

const SUKUNA_PRESETS: Array<{
  name: string;
  stance: SukunaStance;
  eyes: SukunaEyes;
  mouth: SukunaMouth;
  fx: SukunaFx;
  screenBlood: boolean;
  themeId: string;
}> = [
  {
    name: "Battle Demon Cut",
    stance: "battle",
    eyes: "manic",
    mouth: "laugh",
    fx: "dismantle",
    screenBlood: true,
    themeId: "crimson",
  },
  {
    name: "Malevolent Shrine",
    stance: "domain",
    eyes: "manic",
    mouth: "laugh",
    fx: "shrine",
    screenBlood: false,
    themeId: "crimson",
  },
  {
    name: "Claw Dismantle",
    stance: "slash",
    eyes: "manic",
    mouth: "grit",
    fx: "dismantle",
    screenBlood: false,
    themeId: "crimson",
  },
  {
    name: "King's Throne",
    stance: "throne",
    eyes: "calm",
    mouth: "smirk",
    fx: "fuga",
    screenBlood: false,
    themeId: "gold",
  },
];

const FX_THEMES = [
  { id: "gold", name: "Super Ki Gold", primary: "#F59E0B", secondary: "#FDE047" },
  { id: "crimson", name: "Inferno Crimson", primary: "#E11D48", secondary: "#FB923C" },
  { id: "cyan", name: "Kamehameha Cyan", primary: "#0284C7", secondary: "#38BDF8" },
] as const;

export function PrototypeLab() {
  const [activeTab, setActiveTab] = useState<"sukuna" | "goku" | "flame" | "light">("sukuna");

  // Sukuna Rig state
  const [skStance, setSkStance] = useState<SukunaStance>("battle");
  const [skEyes, setSkEyes] = useState<SukunaEyes>("manic");
  const [skMouth, setSkMouth] = useState<SukunaMouth>("laugh");
  const [skFx, setSkFx] = useState<SukunaFx>("dismantle");
  const [skScreenBlood, setSkScreenBlood] = useState(true);
  const [skAutoBlink, setSkAutoBlink] = useState(true);

  // Goku Rig state (defaults to Super Saiyan Power-Up)
  const [gkForm, setGkForm] = useState<GokuForm>("ssj");
  const [gkEyes, setGkEyes] = useState<GokuEyes>("ssj");
  const [gkMouth, setGkMouth] = useState<GokuMouth>("grit");
  const [gkArms, setGkArms] = useState<GokuArms>("powerup");
  const [gkFx, setGkFx] = useState<GokuFx>("flame");
  const [gkLightning, setGkLightning] = useState(true);
  const [gkAutoBlink, setGkAutoBlink] = useState(false);

  // Flame Sticker state
  const [flamePaletteId, setFlamePaletteId] = useState(FLAME_PALETTES[0].id);
  const [flameTrigger, setFlameTrigger] = useState<StickerTrigger>("loop");

  // Light Kira Rig state
  const [v2Eyes, setV2Eyes] = useState<RigV2Eyes>("calm");
  const [v2Mouth, setV2Mouth] = useState<RigV2Mouth>("smirk");
  const [v2Arms, setV2Arms] = useState<RigV2Arms>("writing");
  const [v2Fx, setV2Fx] = useState<RigV2Fx>("writing");
  const [v2AutoBlink, setV2AutoBlink] = useState(true);

  // Shared controls
  const [fxThemeId, setFxThemeId] = useState<string>("crimson");
  const [ground, setGround] = useState<"paper" | "studio" | "grid">("studio");
  const [size, setSize] = useState(280);
  const [speed, setSpeed] = useState(1);

  const activeTheme =
    FX_THEMES.find((t) => t.id === fxThemeId) ?? FX_THEMES[0];
  const activeFlamePalette =
    FLAME_PALETTES.find((p) => p.id === flamePaletteId) ?? FLAME_PALETTES[0];

  const groundClass =
    ground === "paper"
      ? "as-ground-paper"
      : ground === "studio"
        ? "as-ground-studio"
        : "as-checkerboard";

  function toggleSsjTransform() {
    if (gkForm === "base") {
      setGkForm("ssj");
      setGkEyes("ssj");
      setGkFx("flame");
      setGkLightning(true);
      setGkAutoBlink(false);
      setFxThemeId("gold");
    } else {
      setGkForm("base");
      setGkEyes("angry");
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 border-b border-[var(--as-line)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--as-line)] bg-[var(--as-surface)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--as-accent)]">
            Local R&amp;D // Body-Part Rig &amp; SVG FX
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--as-text-strong)] sm:text-3xl">
            Modular Character &amp; Flame Lab
          </h1>
          <p className="mt-1 max-w-lg text-sm text-[var(--as-text)]">
            Separate modular body-part rigs for Ryomen Sukuna, Goku (Base &amp; Super Saiyan),
            and Light Kira, plus a standalone pure-SVG Anime Flame sticker.
          </p>
        </div>

        {/* Character / Sticker Tab Switcher */}
        <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-lg border border-[var(--as-line)] bg-[var(--as-well)] p-1">
          {(
            [
              { id: "sukuna", label: "Sukuna Rig" },
              { id: "goku", label: "Goku Rig" },
              { id: "flame", label: "Flame Sticker" },
              { id: "light", label: "Light Kira Rig" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[var(--as-accent)] text-white"
                  : "text-[var(--as-text)] hover:text-[var(--as-text-strong)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Stage + Controls */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        {/* Left: Live Stage */}
        <div
          className="overflow-hidden rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)]"
          style={{ boxShadow: "var(--as-shadow-ground)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--as-line-faint)] bg-[var(--as-chrome)] px-4 py-2.5">
            <div className="flex items-center gap-1">
              {(["studio", "paper", "grid"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGround(g)}
                  className={`rounded px-2.5 py-1 font-mono text-[11px] capitalize cursor-pointer ${
                    ground === g
                      ? "bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                      : "text-[var(--as-text)] hover:bg-[var(--as-surface)]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
              {activeTab === "sukuna"
                ? `sukuna-local/rig · ${skStance}`
                : activeTab === "goku"
                  ? `goku-local/rig · ${gkForm === "ssj" ? "Super Saiyan" : "Base"}`
                  : activeTab === "flame"
                    ? "Pure SVG + CSS · 0 deps"
                    : "light-local/rig-v2 · 14 layers"}
            </span>
          </div>

          <div
            className={`flex min-h-[400px] items-center justify-center p-6 transition-colors ${groundClass}`}
          >
            {activeTab === "sukuna" && (
              <ModularSukunaRigSticker
                stance={skStance}
                eyes={skEyes}
                mouth={skMouth}
                fx={skFx}
                screenBlood={skScreenBlood}
                autoBlink={skAutoBlink}
                size={size}
                speed={speed}
                fxColor={activeTheme.primary}
                fxSecondary={activeTheme.secondary}
                label="Modular rigged Ryomen Sukuna sticker"
              />
            )}
            {activeTab === "goku" && (
              <ModularGokuRigSticker
                form={gkForm}
                eyes={gkEyes}
                mouth={gkMouth}
                arms={gkArms}
                fx={gkFx}
                showLightning={gkLightning}
                autoBlink={gkAutoBlink}
                size={size}
                speed={speed}
                fxColor={activeTheme.primary}
                fxSecondary={activeTheme.secondary}
                label="Modular rigged Goku sticker"
              />
            )}
            {activeTab === "flame" && (
              <AnimeFlameSticker
                palette={activeFlamePalette}
                size={Math.min(size, 260)}
                speed={speed}
                trigger={flameTrigger}
                label="Animated anime flame sticker"
              />
            )}
            {activeTab === "light" && (
              <ModularLightRigSticker
                eyes={v2Eyes}
                mouth={v2Mouth}
                arms={v2Arms}
                fx={v2Fx}
                autoBlink={v2AutoBlink}
                size={size}
                speed={speed}
                fxColor={activeTheme.primary}
                fxSecondary={activeTheme.secondary}
                label="Modular rigged Light Kira sticker"
              />
            )}
          </div>
        </div>

        {/* Right: Tab-Specific Controls */}
        {activeTab === "sukuna" && (
          <div
            className="rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5 space-y-5"
            style={{ boxShadow: "var(--as-shadow-ground)" }}
          >
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Quick Sukuna Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {SUKUNA_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setSkStance(p.stance);
                      setSkEyes(p.eyes);
                      setSkMouth(p.mouth);
                      setSkFx(p.fx);
                      setSkScreenBlood(p.screenBlood);
                      setFxThemeId(p.themeId);
                    }}
                    className="rounded-md border border-[var(--as-line)] bg-[var(--as-well)] px-3 py-1.5 text-xs font-medium text-[var(--as-text-strong)] hover:border-[var(--as-accent)] cursor-pointer"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Stance Layer
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-[var(--as-text-strong)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skScreenBlood}
                    onChange={(e) => setSkScreenBlood(e.target.checked)}
                  />
                  <span>Screen Blood Splash</span>
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["battle", "domain", "slash", "throne", "idle"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSkStance(item)}
                      className={`rounded-md border px-2.5 py-1.5 font-mono text-xs capitalize cursor-pointer ${
                        skStance === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                    Eyes Layer
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-xs text-[var(--as-text-strong)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={skAutoBlink}
                      onChange={(e) => setSkAutoBlink(e.target.checked)}
                    />
                    <span>Auto-Blink</span>
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["calm", "manic", "blink"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      disabled={skStance === "battle"}
                      onClick={() => setSkEyes(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer disabled:opacity-40 ${
                        skEyes === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Mouth Layer
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["smirk", "laugh", "grit"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      disabled={skStance === "battle"}
                      onClick={() => setSkMouth(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer disabled:opacity-40 ${
                        skMouth === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                SVG FX Layer
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(["dismantle", "shrine", "fuga", "none"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSkFx(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        skFx === item
                          ? "border-transparent bg-[var(--as-accent)] text-white"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <SharedControls
              size={size}
              setSize={setSize}
              speed={speed}
              setSpeed={setSpeed}
              fxThemeId={fxThemeId}
              setFxThemeId={setFxThemeId}
            />
          </div>
        )}

        {activeTab === "goku" && (
          <div
            className="rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5 space-y-5"
            style={{ boxShadow: "var(--as-shadow-ground)" }}
          >
            {/* Presets + Transform button */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Quick Goku Presets
                </span>
                <button
                  type="button"
                  onClick={toggleSsjTransform}
                  className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-500 hover:bg-amber-500/25 cursor-pointer"
                >
                  {gkForm === "ssj" ? "⚡ Revert to Base" : "⚡ Transform SSJ"}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {GOKU_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setGkForm(p.form);
                      setGkEyes(p.eyes);
                      setGkMouth(p.mouth);
                      setGkArms(p.arms);
                      setGkFx(p.fx);
                      setGkAutoBlink(p.autoBlink);
                      setGkLightning(p.showLightning);
                      setFxThemeId(p.themeId);
                    }}
                    className="rounded-md border border-[var(--as-line)] bg-[var(--as-well)] px-3 py-1.5 text-xs font-medium text-[var(--as-text-strong)] hover:border-[var(--as-accent)] cursor-pointer"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Form (Base vs SSJ) */}
            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Form &amp; Hair Layer
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "base", label: "Base (Black)" },
                    { id: "ssj", label: "Super Saiyan (Gold)" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGkForm(item.id)}
                    className={`rounded-md border px-3 py-1.5 font-mono text-xs cursor-pointer ${
                      gkForm === item.id
                        ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Eyes */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Eyes Layer
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-[var(--as-text-strong)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gkAutoBlink}
                    onChange={(e) => setGkAutoBlink(e.target.checked)}
                  />
                  <span>Auto-Blink</span>
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["ssj", "angry", "glare", "calm", "wide", "closed"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGkEyes(item)}
                      className={`rounded-md border px-2.5 py-1.5 font-mono text-xs uppercase cursor-pointer ${
                        gkEyes === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Mouth & Arms */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Mouth Layer
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["grin", "grit", "smirk"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGkMouth(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        gkMouth === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Stance / Arms
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["idle", "powerup"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGkArms(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        gkArms === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* SVG FX */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  SVG FX Layer
                </span>
                {gkFx === "flame" && (
                  <label className="inline-flex items-center gap-1.5 text-xs text-[var(--as-text-strong)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gkLightning}
                      onChange={(e) => setGkLightning(e.target.checked)}
                    />
                    <span>SSJ Lightning</span>
                  </label>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["flame", "kamehameha", "lightning", "none"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setGkFx(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        gkFx === item
                          ? "border-transparent bg-[var(--as-accent)] text-white"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <SharedControls
              size={size}
              setSize={setSize}
              speed={speed}
              setSpeed={setSpeed}
              fxThemeId={fxThemeId}
              setFxThemeId={setFxThemeId}
            />
          </div>
        )}

        {activeTab === "flame" && (
          <div
            className="rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5 space-y-5"
            style={{ boxShadow: "var(--as-shadow-ground)" }}
          >
            <div>
              <h2 className="text-base font-semibold text-[var(--as-text-strong)]">
                Anime Flame // Pure SVG Sticker
              </h2>
              <p className="mt-1 text-xs text-[var(--as-text)]">
                Zero-dependency cel-shaded flame sticker with multi-layer
                billowing flame tongues, rising sparks, and instant SVG export.
              </p>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Flame Palette
              </span>
              <div className="flex flex-wrap gap-2">
                {FLAME_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => setFlamePaletteId(pal.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs cursor-pointer ${
                      flamePaletteId === pal.id
                        ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] text-[var(--as-text-strong)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                    }`}
                  >
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: pal.outer }}
                      aria-hidden="true"
                    />
                    <span>{pal.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Trigger Mode
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(["loop", "hover", "click"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFlameTrigger(t)}
                    className={`rounded-md border px-3 py-1 font-mono text-xs cursor-pointer ${
                      flameTrigger === t
                        ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 rounded-lg border border-[var(--as-line-faint)] bg-[var(--as-well)] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--as-text-strong)]">Size</span>
                  <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
                    {Math.min(size, 260)}px
                  </span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={260}
                  step={10}
                  value={Math.min(size, 260)}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
              </label>

              <label className="flex flex-col gap-1.5 rounded-lg border border-[var(--as-line-faint)] bg-[var(--as-well)] p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--as-text-strong)]">Speed</span>
                  <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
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

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <CopyButton
                text={buildFlameSvgMarkup(activeFlamePalette)}
                label="Copy Standalone SVG"
                variant="primary"
              />
            </div>
          </div>
        )}

        {activeTab === "light" && (
          <div
            className="rounded-[14px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5 space-y-5"
            style={{ boxShadow: "var(--as-shadow-ground)" }}
          >
            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Quick Light Kira Moods
              </div>
              <div className="flex flex-wrap gap-2">
                {LIGHT_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setV2Eyes(p.eyes);
                      setV2Mouth(p.mouth);
                      setV2Arms(p.arms);
                      setV2Fx(p.fx);
                    }}
                    className="rounded-md border border-[var(--as-line)] bg-[var(--as-well)] px-3 py-1.5 text-xs font-medium text-[var(--as-text-strong)] hover:border-[var(--as-accent)] cursor-pointer"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Eyes Layer
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-[var(--as-text-strong)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={v2AutoBlink}
                    onChange={(e) => setV2AutoBlink(e.target.checked)}
                  />
                  <span>Auto-Blink</span>
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["calm", "angry", "shock", "blink"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setV2Eyes(item)}
                    className={`rounded-md border px-3 py-1.5 font-mono text-xs capitalize cursor-pointer ${
                      v2Eyes === item
                        ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                Mouth Layer
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(["smirk", "tense", "laugh"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setV2Mouth(item)}
                    className={`rounded-md border px-3 py-1.5 font-mono text-xs capitalize cursor-pointer ${
                      v2Mouth === item
                        ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                        : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                  Arms Layer
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["idle", "writing"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setV2Arms(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        v2Arms === item
                          ? "border-transparent bg-[var(--as-text-strong)] text-[var(--as-surface)]"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

            <div className="space-y-2">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--as-text-faint)]">
                SVG FX Layer
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(["none", "menacing", "writing", "shock", "lightning"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setV2Fx(item)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs capitalize cursor-pointer ${
                        v2Fx === item
                          ? "border-transparent bg-[var(--as-accent)] text-white"
                          : "border-[var(--as-line)] bg-[var(--as-well)] text-[var(--as-text)]"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            <SharedControls
              size={size}
              setSize={setSize}
              speed={speed}
              setSpeed={setSpeed}
              fxThemeId={fxThemeId}
              setFxThemeId={setFxThemeId}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SharedControls({
  size,
  setSize,
  speed,
  setSpeed,
  fxThemeId,
  setFxThemeId,
}: {
  size: number;
  setSize: (n: number) => void;
  speed: number;
  setSpeed: (n: number) => void;
  fxThemeId: string;
  setFxThemeId: (id: string) => void;
}) {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 rounded-lg border border-[var(--as-line-faint)] bg-[var(--as-well)] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--as-text-strong)]">Size</span>
            <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
              {size}px
            </span>
          </div>
          <input
            type="range"
            min={140}
            max={340}
            step={10}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>

        <label className="flex flex-col gap-1.5 rounded-lg border border-[var(--as-line-faint)] bg-[var(--as-well)] p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--as-text-strong)]">Speed</span>
            <span className="font-mono text-[11px] text-[var(--as-text-faint)]">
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

      <div className="flex flex-wrap items-center gap-1.5">
        {FX_THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            onClick={() => setFxThemeId(theme.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs cursor-pointer ${
              fxThemeId === theme.id
                ? "border-[var(--as-accent)] bg-[var(--as-accent-soft)] text-[var(--as-text-strong)]"
                : "border-[var(--as-line)] bg-[var(--as-surface)] text-[var(--as-text)]"
            }`}
          >
            <span
              className="size-2.5 rounded-full"
              style={{ background: theme.primary }}
              aria-hidden="true"
            />
            <span>{theme.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
