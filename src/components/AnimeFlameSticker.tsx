"use client";

import { useState, type CSSProperties } from "react";
import {
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  type ReducedMotionMode,
  type StickerTrigger,
} from "@anistix/core";

export interface FlamePalette {
  id: string;
  name: string;
  outer: string;
  mid: string;
  core: string;
  ink: string;
}

export const FLAME_PALETTES: FlamePalette[] = [
  {
    id: "ssj-gold",
    name: "Super Ki Gold",
    outer: "#F97316",
    mid: "#FACC15",
    core: "#FEF9C3",
    ink: "#161824",
  },
  {
    id: "inferno",
    name: "Inferno Crimson",
    outer: "#E11D48",
    mid: "#FB923C",
    core: "#FEF08A",
    ink: "#161824",
  },
  {
    id: "ki-blue",
    name: "Kamehameha Blue",
    outer: "#0284C7",
    mid: "#38BDF8",
    core: "#E0F2FE",
    ink: "#0F172A",
  },
  {
    id: "amaterasu",
    name: "Void Violet",
    outer: "#7C3AED",
    mid: "#C084FC",
    core: "#F5F3FF",
    ink: "#181029",
  },
];

const FLAME_CSS = `
.anistix-flame .fl-outer {
  transform-origin: 120px 206px;
}
.anistix-flame .fl-mid {
  transform-origin: 120px 204px;
}
.anistix-flame .fl-core {
  transform-origin: 120px 202px;
}
.anistix-flame .fl-wing-l {
  transform-origin: 68px 180px;
}
.anistix-flame .fl-wing-r {
  transform-origin: 172px 180px;
}
.anistix-flame .fl-ember-1,
.anistix-flame .fl-ember-2,
.anistix-flame .fl-ember-3 {
  transform-box: fill-box;
  transform-origin: center;
}

@media (prefers-reduced-motion: no-preference) {
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-outer {
    animation: flBillow calc(950ms / var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-mid {
    animation: flInnerLick calc(780ms / var(--stix-speed, 1)) ease-in-out calc(-200ms / var(--stix-speed, 1)) var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-core {
    animation: flCorePulse calc(640ms / var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-wing-l {
    animation: flWingLeft calc(840ms / var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-wing-r {
    animation: flWingRight calc(840ms / var(--stix-speed, 1)) ease-in-out calc(-350ms / var(--stix-speed, 1)) var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-ember-1 {
    animation: flEmberRise calc(1300ms / var(--stix-speed, 1)) ease-out var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-ember-2 {
    animation: flEmberRise calc(1300ms / var(--stix-speed, 1)) ease-out calc(-450ms / var(--stix-speed, 1)) var(--stix-iterations, infinite);
  }
  .anistix-flame[data-stix-state="playing"][data-stix-rm="auto"] .fl-ember-3 {
    animation: flEmberRise calc(1300ms / var(--stix-speed, 1)) ease-out calc(-900ms / var(--stix-speed, 1)) var(--stix-iterations, infinite);
  }
}

@keyframes flBillow {
  0%, 100% { transform: scale(1, 1) skewX(0deg); }
  35% { transform: scale(0.97, 1.06) skewX(-2.5deg); }
  70% { transform: scale(1.03, 0.96) skewX(2.5deg); }
}
@keyframes flInnerLick {
  0%, 100% { transform: scale(1, 1) skewX(1deg); }
  50% { transform: scale(1.04, 1.09) skewX(-3deg); }
}
@keyframes flCorePulse {
  0%, 100% { transform: scale(1, 1); }
  50% { transform: scale(1.08, 1.12); }
}
@keyframes flWingLeft {
  0%, 100% { transform: rotate(0deg) translateY(0px); }
  50% { transform: rotate(-6deg) translateY(-6px); }
}
@keyframes flWingRight {
  0%, 100% { transform: rotate(0deg) translateY(0px); }
  50% { transform: rotate(6deg) translateY(-6px); }
}
@keyframes flEmberRise {
  0% { transform: translateY(8px) scale(1); opacity: 0.95; }
  80% { transform: translateY(-34px) scale(0.65); opacity: 0.2; }
  100% { transform: translateY(8px) scale(1); opacity: 0; }
}
`;

export function buildFlameSvgMarkup(palette: FlamePalette): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" class="anistix-flame">
<style>${FLAME_CSS.replace(/\n/g, "")}</style>
<ellipse cx="120" cy="212" rx="54" ry="9" fill="${palette.outer}" opacity="0.22" />
<path class="fl-wing-l" d="M74 188 C52 170, 44 142, 62 114 C64 134, 74 144, 84 156 Z" fill="${palette.outer}" stroke="${palette.ink}" stroke-width="3.6" stroke-linejoin="round" />
<path class="fl-wing-r" d="M166 188 C188 170, 196 142, 178 114 C176 134, 166 144, 156 156 Z" fill="${palette.outer}" stroke="${palette.ink}" stroke-width="3.6" stroke-linejoin="round" />
<path class="fl-outer" d="M120 206 C76 206, 56 172, 64 132 C70 104, 88 88, 92 60 C104 78, 112 84, 120 30 C138 66, 154 78, 156 108 C166 96, 170 84, 168 68 C184 98, 186 142, 174 172 C164 196, 144 206, 120 206 Z" fill="${palette.outer}" stroke="${palette.ink}" stroke-width="4" stroke-linejoin="round" />
<path class="fl-mid" d="M120 204 C88 204, 76 178, 82 148 C88 124, 104 114, 108 86 C118 104, 122 106, 128 66 C140 96, 152 110, 158 144 C162 178, 148 204, 120 204 Z" fill="${palette.mid}" stroke="${palette.ink}" stroke-width="3" stroke-linejoin="round" />
<path class="fl-core" d="M120 202 C102 202, 96 184, 102 164 C108 148, 116 140, 120 118 C128 140, 136 150, 140 168 C144 186, 136 202, 120 202 Z" fill="${palette.core}" />
<path class="fl-ember-1" d="M62 84 L65 92 L73 95 L65 98 L62 106 L59 98 L51 95 L59 92 Z" fill="${palette.mid}" stroke="${palette.ink}" stroke-width="2" stroke-linejoin="round" />
<circle class="fl-ember-2" cx="178" cy="78" r="4.5" fill="${palette.mid}" stroke="${palette.ink}" stroke-width="2" />
<circle class="fl-ember-3" cx="138" cy="44" r="3.5" fill="${palette.core}" stroke="${palette.ink}" stroke-width="1.8" />
</svg>`;
}

export interface AnimeFlameStickerProps {
  palette?: FlamePalette;
  size?: number | string;
  speed?: number;
  trigger?: StickerTrigger;
  reducedMotion?: ReducedMotionMode;
  label?: string;
  decorative?: boolean;
  className?: string;
}

export function AnimeFlameSticker({
  palette = FLAME_PALETTES[0],
  size = 180,
  speed = 1,
  trigger = "loop",
  reducedMotion = "auto",
  label = "Animated anime flame sticker",
  decorative,
  className,
}: AnimeFlameStickerProps) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const cssVars = computeStickerCssVars({
    speed,
    trigger,
  });
  const a11yProps = computeStickerA11y({ label, decorative });
  const resolvedSize = normalizeStickerSize(size);

  const playing =
    trigger === "loop" ||
    trigger === "mount" ||
    (trigger === "hover" && hovered) ||
    (trigger === "click" && clicked);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width={resolvedSize}
      height={resolvedSize}
      className={["anistix-flame", className].filter(Boolean).join(" ")}
      style={
        {
          display: "inline-block",
          flexShrink: 0,
          verticalAlign: "middle",
          cursor: trigger === "click" ? "pointer" : undefined,
          ...cssVars,
        } as CSSProperties
      }
      data-stix-state={playing ? "playing" : "idle"}
      data-stix-rm={reducedMotion}
      onMouseEnter={() => trigger === "hover" && setHovered(true)}
      onMouseLeave={() => trigger === "hover" && setHovered(false)}
      onClick={() => trigger === "click" && setClicked((c) => !c)}
      {...a11yProps}
    >
      <style dangerouslySetInnerHTML={{ __html: FLAME_CSS }} />
      <ellipse cx="120" cy="212" rx="54" ry="9" fill={palette.outer} opacity="0.22" />
      <path
        className="fl-wing-l"
        d="M74 188 C52 170, 44 142, 62 114 C64 134, 74 144, 84 156 Z"
        fill={palette.outer}
        stroke={palette.ink}
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path
        className="fl-wing-r"
        d="M166 188 C188 170, 196 142, 178 114 C176 134, 166 144, 156 156 Z"
        fill={palette.outer}
        stroke={palette.ink}
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <path
        className="fl-outer"
        d="M120 206 C76 206, 56 172, 64 132 C70 104, 88 88, 92 60 C104 78, 112 84, 120 30 C138 66, 154 78, 156 108 C166 96, 170 84, 168 68 C184 98, 186 142, 174 172 C164 196, 144 206, 120 206 Z"
        fill={palette.outer}
        stroke={palette.ink}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        className="fl-mid"
        d="M120 204 C88 204, 76 178, 82 148 C88 124, 104 114, 108 86 C118 104, 122 106, 128 66 C140 96, 152 110, 158 144 C162 178, 148 204, 120 204 Z"
        fill={palette.mid}
        stroke={palette.ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        className="fl-core"
        d="M120 202 C102 202, 96 184, 102 164 C108 148, 116 140, 120 118 C128 140, 136 150, 140 168 C144 186, 136 202, 120 202 Z"
        fill={palette.core}
      />
      <path
        className="fl-ember-1"
        d="M62 84 L65 92 L73 95 L65 98 L62 106 L59 98 L51 95 L59 92 Z"
        fill={palette.mid}
        stroke={palette.ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        className="fl-ember-2"
        cx="178"
        cy="78"
        r="4.5"
        fill={palette.mid}
        stroke={palette.ink}
        strokeWidth="2"
      />
      <circle
        className="fl-ember-3"
        cx="138"
        cy="44"
        r="3.5"
        fill={palette.core}
        stroke={palette.ink}
        strokeWidth="1.8"
      />
    </svg>
  );
}

