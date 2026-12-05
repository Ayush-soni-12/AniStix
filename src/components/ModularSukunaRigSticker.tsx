"use client";

import type { CSSProperties } from "react";
import {
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  type ReducedMotionMode,
  type StickerTrigger,
} from "@anistix/core";

export type SukunaStance = "idle" | "domain" | "slash" | "throne" | "battle";
export type SukunaEyes = "calm" | "manic" | "blink";
export type SukunaMouth = "smirk" | "laugh" | "grit";
export type SukunaFx = "none" | "shrine" | "dismantle" | "fuga";

export interface ModularSukunaRigStickerProps {
  stance?: SukunaStance;
  eyes?: SukunaEyes;
  mouth?: SukunaMouth;
  fx?: SukunaFx;
  screenBlood?: boolean;
  autoBlink?: boolean;
  size?: number | string;
  speed?: number;
  trigger?: StickerTrigger;
  reducedMotion?: ReducedMotionMode;
  fxColor?: string;
  fxSecondary?: string;
  label?: string;
  decorative?: boolean;
  className?: string;
}

const SUKUNA_RIG_CSS = `
.anistix-sukuna-rig .sk-torso {
  transform-origin: 250px 475px;
}
.anistix-sukuna-rig .sk-head {
  transform-origin: 250px 175px;
}
.anistix-sukuna-rig .sk-hair {
  transform-origin: 250px 55px;
}
.anistix-sukuna-rig .sk-hands-domain {
  transform-origin: 250px 330px;
}
.anistix-sukuna-rig .sk-arm-claw {
  transform-origin: 148px 318px;
}
.anistix-sukuna-rig .sk-arm-throne {
  transform-origin: 120px 282px;
}
.anistix-sukuna-rig .sk-battle-body {
  transform-origin: 220px 420px;
}
.anistix-sukuna-rig .sk-battle-hair {
  transform-origin: 295px 88px;
}
.anistix-sukuna-rig .sk-battle-demon {
  transform-origin: 420px 430px;
}
.anistix-sukuna-rig .sk-blood-screen {
  transform-origin: 250px 250px;
}
.anistix-sukuna-rig .sk-eyes-open {
  opacity: 1;
}
.anistix-sukuna-rig .sk-eyes-closed {
  opacity: 0;
}
.anistix-sukuna-rig .sk-fx-aura,
.anistix-sukuna-rig .sk-fx-slash-1,
.anistix-sukuna-rig .sk-fx-slash-2,
.anistix-sukuna-rig .sk-fx-flame-back,
.anistix-sukuna-rig .sk-fx-flame-mid,
.anistix-sukuna-rig .sk-blood-drop-1,
.anistix-sukuna-rig .sk-blood-drop-2,
.anistix-sukuna-rig .sk-blood-drop-3 {
  transform-box: fill-box;
  transform-origin: center;
}
.anistix-sukuna-rig .sk-fx-flame-back,
.anistix-sukuna-rig .sk-fx-flame-mid {
  transform-origin: 250px 465px;
}

@media (prefers-reduced-motion: no-preference) {
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-torso {
    animation: skBreathe calc(2200ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-head {
    animation: skHeadAct calc(2200ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-hair {
    animation: skHairSway calc(1500ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-hands-domain {
    animation: skDomainPulse calc(1400ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-arm-claw {
    animation: skClawLunge calc(1150ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-arm-throne {
    animation: skThroneTap calc(2400ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-battle-body {
    animation: skBattleStrike calc(960ms / var(--stix-speed, 1)) cubic-bezier(0.25, 0.9, 0.3, 1) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-battle-hair {
    animation: skHairSway calc(720ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-battle-demon {
    animation: skDemonHit calc(960ms / var(--stix-speed, 1)) ease-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-blood-screen {
    animation: skBloodSplash calc(960ms / var(--stix-speed, 1)) ease-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .sk-eyes-open {
    animation: skEyesOpen calc(3200ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .sk-eyes-closed {
    animation: skEyesClosed calc(3200ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-fx-aura {
    animation: skAuraPulse calc(1600ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-fx-slash-1 {
    animation: skSlashFlash calc(960ms / var(--stix-speed, 1)) ease-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-fx-slash-2 {
    animation: skSlashFlash calc(960ms / var(--stix-speed, 1)) ease-out calc(-320ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-fx-flame-back {
    animation: skFlameLick calc(780ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-fx-flame-mid {
    animation: skFlameLickAlt calc(620ms / var(--stix-speed, 1)) ease-in-out calc(-240ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-blood-drop-1 {
    animation: skBloodFly calc(960ms / var(--stix-speed, 1)) ease-out infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-blood-drop-2 {
    animation: skBloodFly calc(960ms / var(--stix-speed, 1)) ease-out calc(-260ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-sukuna-rig[data-stix-state="playing"][data-stix-rm="auto"] .sk-blood-drop-3 {
    animation: skBloodFly calc(960ms / var(--stix-speed, 1)) ease-out calc(-520ms / var(--stix-speed, 1)) infinite;
  }
}

@keyframes skBreathe {
  0%, 100% { transform: translateY(0px) scaleY(1); }
  50% { transform: translateY(-2px) scaleY(1.015); }
}
@keyframes skHeadAct {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-2.5px) rotate(-1.5deg); }
}
@keyframes skHairSway {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-1.2deg); }
}
@keyframes skDomainPulse {
  0%, 100% { transform: translateY(0px) scale(1); }
  50% { transform: translateY(-3px) scale(1.028); }
}
@keyframes skClawLunge {
  0%, 100% { transform: rotate(0deg) translate(0px, 0px); }
  45% { transform: rotate(-2.2deg) translate(2px, -3px) scale(1.03); }
}
@keyframes skThroneTap {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(1.2deg) translateY(-1px); }
}
@keyframes skBattleStrike {
  0%, 100% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
  22% { transform: translate(-4px, 3px) scale(1.032) rotate(-1.6deg); }
  48% { transform: translate(3px, -2px) scale(1.015) rotate(0.8deg); }
}
@keyframes skDemonHit {
  0%, 15% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
  26% { transform: translate(8px, 6px) rotate(2.2deg); opacity: 0.78; }
  38% { transform: translate(-3px, 2px) rotate(-1deg); opacity: 0.96; }
  60%, 100% { transform: translate(0px, 0px) rotate(0deg); opacity: 1; }
}
@keyframes skBloodSplash {
  0%, 16% { transform: scale(0.95); opacity: 0.72; }
  28% { transform: scale(1.045); opacity: 1; }
  75%, 100% { transform: scale(0.98); opacity: 0.84; }
}
@keyframes skEyesOpen {
  0%, 46%, 52%, 100% { opacity: 1; }
  47%, 51% { opacity: 0; }
}
@keyframes skEyesClosed {
  0%, 46%, 52%, 100% { opacity: 0; }
  47%, 51% { opacity: 1; }
}
@keyframes skAuraPulse {
  0%, 100% { transform: scale(0.96); opacity: 0.56; }
  50% { transform: scale(1.06); opacity: 0.9; }
}
@keyframes skSlashFlash {
  0%, 12% { transform: scale(0.84); opacity: 0; }
  24% { transform: scale(1.08); opacity: 1; }
  54% { transform: scale(1.02); opacity: 0.35; }
  100% { transform: scale(0.92); opacity: 0; }
}
@keyframes skFlameLick {
  0%, 100% { transform: scale(1, 1) skewX(0deg); opacity: 0.88; }
  50% { transform: scale(1.05, 1.09) skewX(-2deg); opacity: 1; }
}
@keyframes skFlameLickAlt {
  0%, 100% { transform: scale(0.98, 1) skewX(1.5deg); opacity: 0.75; }
  50% { transform: scale(1.04, 1.08) skewX(-2deg); opacity: 0.96; }
}
@keyframes skBloodFly {
  0%, 15% { transform: translate(0px, 0px) scale(0.6); opacity: 0; }
  28% { transform: translate(10px, -12px) scale(1.1); opacity: 0.96; }
  85%, 100% { transform: translate(26px, -28px) scale(0.85); opacity: 0; }
}
`;

export function ModularSukunaRigSticker({
  stance = "battle",
  eyes = "manic",
  mouth = "laugh",
  fx = "dismantle",
  screenBlood = true,
  autoBlink = true,
  size = 280,
  speed = 1,
  trigger = "loop",
  reducedMotion = "auto",
  fxColor = "#E11D48",
  fxSecondary = "#F59E0B",
  label,
  decorative,
  className,
}: ModularSukunaRigStickerProps) {
  const cssVars = computeStickerCssVars({
    speed,
    trigger,
    palette: { fx: fxColor, accent: fxSecondary },
  });
  const a11yProps = computeStickerA11y({ label, decorative });
  const resolvedSize = normalizeStickerSize(size);
  const sukunaUrl = (file: string) => `/api/prototype/sukuna/${file}`;
  const isBattle = stance === "battle";
  const shouldBlink = autoBlink && eyes !== "blink";

  const torsoFile =
    stance === "idle"
      ? "torso-idle.png"
      : stance === "domain"
        ? "torso-domain.png"
        : stance === "slash"
          ? "torso-slash.png"
          : "torso-throne.png";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={resolvedSize}
      height={resolvedSize}
      className={["anistix-sukuna-rig", className].filter(Boolean).join(" ")}
      style={
        {
          display: "inline-block",
          flexShrink: 0,
          verticalAlign: "middle",
          overflow: "visible",
          ...cssVars,
        } as CSSProperties
      }
      data-stix-state="playing"
      data-stix-rm={reducedMotion}
      data-blink={shouldBlink ? "true" : "false"}
      {...a11yProps}
    >
      <defs>
        <radialGradient id="sk-aura-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={fxColor} stopOpacity="0.54" />
          <stop offset="60%" stopColor={fxColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor={fxColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sk-flame-fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="97%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="sk-flame-mask">
          <rect x="0" y="0" width="500" height="510" fill="url(#sk-flame-fade)" />
        </mask>
      </defs>

      <style dangerouslySetInnerHTML={{ __html: SUKUNA_RIG_CSS }} />

      {/* BACK CURSED AURA & FUGA / SHRINE FX */}
      {fx !== "none" && (
        <g aria-hidden="true">
          <circle className="sk-fx-aura" cx="250" cy="255" r="222" fill="url(#sk-aura-grad)" />

          {fx === "shrine" && (
            <g className="sk-fx-aura">
              <circle
                cx="250"
                cy="245"
                r="186"
                fill="none"
                stroke={fxColor}
                strokeWidth="3"
                strokeDasharray="24 12 6 12"
                opacity="0.62"
              />
              <circle
                cx="250"
                cy="245"
                r="154"
                fill="none"
                stroke={fxSecondary}
                strokeWidth="1.8"
                strokeDasharray="10 14"
                opacity="0.45"
              />
            </g>
          )}

          {fx === "fuga" && (
            <g mask="url(#sk-flame-mask)">
              <g className="sk-fx-flame-back">
                <path
                  d="M96 492 C66 420, 52 342, 86 262 C70 288, 60 292, 64 238 C76 182, 114 148, 124 94 C140 132, 166 142, 182 90 C202 34, 232 16, 250 6 C272 22, 300 38, 318 92 C334 140, 360 132, 376 92 C386 146, 424 182, 436 240 C440 290, 428 286, 414 260 C448 338, 434 420, 404 492 Q250 508 96 492 Z"
                  fill={fxColor}
                  opacity="0.46"
                  stroke={fxSecondary}
                  strokeWidth="3"
                />
              </g>
              <g className="sk-fx-flame-mid">
                <path
                  d="M122 490 C94 426, 92 346, 120 278 C110 296, 108 242, 138 192 C156 164, 174 134, 194 70 C216 110, 238 62, 252 34 C268 68, 288 110, 308 74 C326 134, 346 162, 366 196 C392 240, 390 294, 380 276 C408 346, 406 426, 378 490 Q250 504 122 490 Z"
                  fill={fxSecondary}
                  opacity="0.32"
                />
              </g>
            </g>
          )}
        </g>
      )}

      {/* CHARACTER LAYERS: BATTLE DEMON-CUT MODE vs STANDARD RIG STANCES */}
      {isBattle ? (
        <>
          <g className="sk-battle-demon">
            <image href={sukunaUrl("battle-demon.png")} x="0" y="0" width="500" height="500" />
          </g>

          <g className="sk-battle-body">
            <image href={sukunaUrl("battle-body.png")} x="0" y="0" width="500" height="500" />
            <image href={sukunaUrl("battle-mouth-grin.png")} x="0" y="0" width="500" height="500" />
            <image
              className="sk-eyes-open"
              href={sukunaUrl("battle-eyes-open.png")}
              x="0"
              y="0"
              width="500"
              height="500"
            />
            {autoBlink && (
              <image
                className="sk-eyes-closed"
                href={sukunaUrl("battle-eyes-blink.png")}
                x="0"
                y="0"
                width="500"
                height="500"
              />
            )}
            <g className="sk-battle-hair">
              <image href={sukunaUrl("battle-hair.png")} x="0" y="0" width="500" height="500" />
            </g>
          </g>
        </>
      ) : (
        <>
          <g className="sk-torso">
            <image href={sukunaUrl(torsoFile)} x="0" y="0" width="500" height="500" />
          </g>

          <g className="sk-head">
            <image href={sukunaUrl("head-base.png")} x="0" y="0" width="500" height="500" />
            <image href={sukunaUrl(`mouth-${mouth}.png`)} x="0" y="0" width="500" height="500" />
            <image
              className="sk-eyes-open"
              href={sukunaUrl(`eyes-${eyes}.png`)}
              x="0"
              y="0"
              width="500"
              height="500"
            />
            {shouldBlink && (
              <image
                className="sk-eyes-closed"
                href={sukunaUrl("eyes-blink.png")}
                x="0"
                y="0"
                width="500"
                height="500"
              />
            )}
            <g className="sk-hair">
              <image href={sukunaUrl("hair-top.png")} x="0" y="0" width="500" height="500" />
            </g>
          </g>

          {stance === "domain" && (
            <g className="sk-hands-domain">
              <image href={sukunaUrl("hands-domain.png")} x="0" y="0" width="500" height="500" />
            </g>
          )}
          {stance === "slash" && (
            <g className="sk-arm-claw">
              <image href={sukunaUrl("arm-right-claw.png")} x="0" y="0" width="500" height="500" />
            </g>
          )}
          {stance === "throne" && (
            <g className="sk-arm-throne">
              <image href={sukunaUrl("arm-right-throne.png")} x="0" y="0" width="500" height="500" />
            </g>
          )}
        </>
      )}

      {/* FRONT DISMANTLE / CLEAVE SLASHES + FLYING BLOOD DROPLETS */}
      {fx === "dismantle" && (
        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          <g className="sk-fx-slash-1">
            <path
              d="M95 456 Q275 340 462 214 L446 232 Q278 352 108 466 Z"
              fill="#FFFFFF"
              stroke={fxColor}
              strokeWidth="2.5"
            />
          </g>
          <g className="sk-fx-slash-2">
            <path
              d="M66 352 Q242 260 444 134 L424 152 Q246 272 78 364 Z"
              fill={fxSecondary}
              stroke={fxColor}
              strokeWidth="2"
              opacity="0.88"
            />
          </g>
          <circle className="sk-blood-drop-1" cx="352" cy="276" r="5" fill="#DC2626" />
          <circle className="sk-blood-drop-2" cx="290" cy="368" r="4" fill="#991B1B" />
          <circle className="sk-blood-drop-3" cx="394" cy="210" r="4.5" fill="#EF4444" />
        </g>
      )}

      {/* FOREGROUND SCREEN BLOOD SPLATTER OVERLAY */}
      {screenBlood && (
        <g className="sk-blood-screen" aria-hidden="true" style={{ pointerEvents: "none" }}>
          <image href={sukunaUrl("blood-screen-fx.png")} x="0" y="0" width="500" height="500" />
        </g>
      )}
    </svg>
  );
}

