"use client";

import type { CSSProperties } from "react";
import {
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  type ReducedMotionMode,
  type StickerTrigger,
} from "@anistix/core";

export type GokuForm = "base" | "ssj";
export type GokuEyes = "calm" | "glare" | "angry" | "wide" | "closed" | "ssj";
export type GokuMouth = "grin" | "grit" | "smirk";
export type GokuArms = "idle" | "powerup";
export type GokuFx = "none" | "flame" | "kamehameha" | "lightning";

export interface ModularGokuRigStickerProps {
  form?: GokuForm;
  eyes?: GokuEyes;
  mouth?: GokuMouth;
  arms?: GokuArms;
  fx?: GokuFx;
  showLightning?: boolean;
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

const GOKU_RIG_CSS = `
.anistix-goku-rig .gk-torso {
  transform-origin: 250px 480px;
}
.anistix-goku-rig .gk-head {
  transform-origin: 250px 266px;
}
.anistix-goku-rig .gk-hair {
  transform-origin: 250px 175px;
}
.anistix-goku-rig .gk-arm-r {
  transform-origin: 132px 292px;
}
.anistix-goku-rig .gk-arm-l {
  transform-origin: 368px 292px;
}
.anistix-goku-rig .gk-eyes-open {
  opacity: 1;
}
.anistix-goku-rig .gk-eyes-closed {
  opacity: 0;
}
.anistix-goku-rig .gk-flame-back,
.anistix-goku-rig .gk-flame-mid,
.anistix-goku-rig .gk-flame-front,
.anistix-goku-rig .gk-kame-orb,
.anistix-goku-rig .gk-kame-rings,
.anistix-goku-rig .gk-bolt,
.anistix-goku-rig .gk-spark-1,
.anistix-goku-rig .gk-spark-2,
.anistix-goku-rig .gk-spark-3 {
  transform-box: fill-box;
  transform-origin: center;
}
.anistix-goku-rig .gk-flame-back,
.anistix-goku-rig .gk-flame-mid {
  transform-origin: 250px 465px;
}

@media (prefers-reduced-motion: no-preference) {
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-torso {
    animation: gkPowerBreathe calc(1800ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-fx="flame"] .gk-torso,
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-fx="kamehameha"] .gk-torso,
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-arms="powerup"] .gk-torso {
    animation: gkSurgeBreathe calc(1050ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-head {
    animation: gkHeadFocus calc(2000ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-hair {
    animation: gkHairSurge calc(740ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-arms="powerup"] .gk-arm-r {
    animation: gkArmRightPower calc(680ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-arms="powerup"] .gk-arm-l {
    animation: gkArmLeftPower calc(680ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .gk-eyes-open {
    animation: gkEyesOpen calc(3400ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .gk-eyes-closed {
    animation: gkEyesClosed calc(3400ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-flame-back {
    animation: gkFlameLick calc(780ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-flame-mid {
    animation: gkFlameLickAlt calc(620ms / var(--stix-speed, 1)) ease-in-out calc(-240ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-flame-front {
    animation: gkFlameFront calc(900ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-kame-orb {
    animation: gkOrbPulse calc(680ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-kame-rings {
    animation: gkOrbSpin calc(1500ms / var(--stix-speed, 1)) linear infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-bolt {
    animation: gkBoltSnap calc(880ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-spark-1 {
    animation: gkSparkRise calc(1200ms / var(--stix-speed, 1)) ease-out infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-spark-2 {
    animation: gkSparkRise calc(1200ms / var(--stix-speed, 1)) ease-out calc(-400ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-goku-rig[data-stix-state="playing"][data-stix-rm="auto"] .gk-spark-3 {
    animation: gkSparkRise calc(1200ms / var(--stix-speed, 1)) ease-out calc(-800ms / var(--stix-speed, 1)) infinite;
  }
}

@keyframes gkPowerBreathe {
  0%, 100% { transform: translateY(0px) scaleY(1); }
  50% { transform: translateY(-2px) scaleY(1.018); }
}
@keyframes gkSurgeBreathe {
  0%, 100% { transform: translateY(0px) scale(1, 1); }
  30% { transform: translate(-1.5px, -3px) scale(1.012, 1.022); }
  65% { transform: translate(1.5px, -1.5px) scale(0.995, 1.01); }
}
@keyframes gkHeadFocus {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-3px) rotate(-1.8deg); }
}
@keyframes gkHairSurge {
  0%, 100% { transform: rotate(0deg) scaleY(1); }
  50% { transform: rotate(-1.6deg) scaleY(1.024); }
}
@keyframes gkArmRightPower {
  0%, 100% { transform: rotate(0deg) translate(0px, 0px); }
  25% { transform: rotate(2deg) translate(-3px, -2px); }
  60% { transform: rotate(-1.5deg) translate(1px, 1px); }
}
@keyframes gkArmLeftPower {
  0%, 100% { transform: rotate(0deg) translate(0px, 0px); }
  25% { transform: rotate(-2deg) translate(3px, -2px); }
  60% { transform: rotate(1.5deg) translate(-1px, 1px); }
}
@keyframes gkEyesOpen {
  0%, 46%, 52%, 100% { opacity: 1; }
  47%, 51% { opacity: 0; }
}
@keyframes gkEyesClosed {
  0%, 46%, 52%, 100% { opacity: 0; }
  47%, 51% { opacity: 1; }
}
@keyframes gkFlameLick {
  0%, 100% { transform: scale(1, 1) skewX(0deg); opacity: 0.9; }
  35% { transform: scale(1.04, 1.09) skewX(-2.2deg); opacity: 1; }
  70% { transform: scale(0.98, 1.04) skewX(2.2deg); opacity: 0.84; }
}
@keyframes gkFlameLickAlt {
  0%, 100% { transform: scale(0.98, 1) skewX(1.5deg); opacity: 0.78; }
  50% { transform: scale(1.05, 1.1) skewX(-2deg); opacity: 0.98; }
}
@keyframes gkFlameFront {
  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.85; }
  50% { transform: translateY(-10px) scale(1.06); opacity: 0.48; }
}
@keyframes gkOrbPulse {
  0%, 100% { transform: scale(0.92); opacity: 0.92; }
  50% { transform: scale(1.16); opacity: 1; }
}
@keyframes gkOrbSpin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes gkBoltSnap {
  0%, 100% { transform: scale(1); opacity: 0.92; }
  50% { transform: scale(1.06); opacity: 0.42; }
}
@keyframes gkSparkRise {
  0% { transform: translateY(10px) scale(0.8); opacity: 0.95; }
  80% { transform: translateY(-48px) scale(1.15); opacity: 0.15; }
  100% { transform: translateY(10px) scale(0.8); opacity: 0; }
}
`;

export function ModularGokuRigSticker({
  form = "ssj",
  eyes = "ssj",
  mouth = "grit",
  arms = "powerup",
  fx = "flame",
  showLightning = true,
  autoBlink = false,
  size = 280,
  speed = 1,
  trigger = "loop",
  reducedMotion = "auto",
  fxColor = "#F59E0B",
  fxSecondary = "#FDE047",
  label,
  decorative,
  className,
}: ModularGokuRigStickerProps) {
  const cssVars = computeStickerCssVars({
    speed,
    trigger,
    palette: { fx: fxColor, accent: fxSecondary },
  });
  const a11yProps = computeStickerA11y({ label, decorative });
  const resolvedSize = normalizeStickerSize(size);
  const gokuUrl = (file: string) => `/api/prototype/goku/${file}`;
  const shouldBlink = autoBlink && eyes !== "closed";

  const torsoFile = arms === "idle" ? "torso-idle.png" : "torso-powerup.png";

  const headFile = form === "ssj" ? "head-base-ssj.png" : "head-base.png";
  const hairFile = form === "ssj" ? "hair-ssj.png" : "hair-top.png";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={resolvedSize}
      height={resolvedSize}
      className={["anistix-goku-rig", className].filter(Boolean).join(" ")}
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
      data-fx={fx}
      data-arms={arms}
      data-blink={shouldBlink ? "true" : "false"}
      {...a11yProps}
    >
      <defs>
        <radialGradient id="gk-aura-glow" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor={fxSecondary} stopOpacity="0.62" />
          <stop offset="55%" stopColor={fxColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={fxColor} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gk-kame-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="32%" stopColor="#7DD3FC" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#0284C7" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gk-flame-fade-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="97%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="gk-flame-fade-mask">
          <rect x="0" y="0" width="500" height="510" fill="url(#gk-flame-fade-grad)" />
        </mask>
      </defs>

      <style dangerouslySetInnerHTML={{ __html: GOKU_RIG_CSS }} />

      {/* BACK SVG FX */}
      {fx !== "none" && (
        <g aria-hidden="true">
          <ellipse cx="250" cy="270" rx="232" ry="230" fill="url(#gk-aura-glow)" />

          {fx === "flame" && (
            <>
              {/* Smoothly faded organic flame silhouette (zero flat bottom edge!) */}
              <g mask="url(#gk-flame-fade-mask)">
                <g className="gk-flame-back">
                  <path
                    d="M96 492 C66 420, 52 342, 86 262 C70 288, 60 292, 64 238 C76 182, 114 148, 124 94 C140 132, 166 142, 182 90 C202 34, 232 16, 250 6 C272 22, 300 38, 318 92 C334 140, 360 132, 376 92 C386 146, 424 182, 436 240 C440 290, 428 286, 414 260 C448 338, 434 420, 404 492 Q250 508 96 492 Z"
                    fill={fxColor}
                    opacity="0.45"
                    stroke={fxSecondary}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </g>
                <g className="gk-flame-mid">
                  <path
                    d="M122 490 C94 426, 92 346, 120 278 C110 296, 108 242, 138 192 C156 164, 174 134, 194 70 C216 110, 238 62, 252 34 C268 68, 288 110, 308 74 C326 134, 346 162, 366 196 C392 240, 390 294, 380 276 C408 346, 406 426, 378 490 Q250 504 122 490 Z"
                    fill={fxSecondary}
                    opacity="0.34"
                  />
                </g>
              </g>
              <ellipse
                cx="250"
                cy="474"
                rx="172"
                ry="14"
                fill="none"
                stroke={fxSecondary}
                strokeWidth="3"
                strokeDasharray="16 10"
                opacity="0.58"
              />
            </>
          )}

          {fx === "kamehameha" && (
            <g className="gk-bolt" opacity="0.65">
              <line x1="38" y1="90" x2="146" y2="164" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              <line x1="28" y1="210" x2="112" y2="236" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
              <line x1="462" y1="90" x2="354" y2="164" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              <line x1="472" y1="210" x2="388" y2="236" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          {(fx === "lightning" || (showLightning && fx === "flame")) && (
            <g className="gk-bolt">
              <path
                d="M74 58 L112 126 L86 138 L134 216 L104 160 L130 146 Z"
                fill={fxSecondary}
                stroke={fxColor}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M426 58 L388 126 L414 138 L366 216 L396 160 L370 146 Z"
                fill={fxSecondary}
                stroke={fxColor}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path
                d="M68 292 L102 334 L82 344 L116 394"
                fill="none"
                stroke={fxSecondary}
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M432 292 L398 334 L418 344 L384 394"
                fill="none"
                stroke={fxSecondary}
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      )}

      {/* TORSO LAYER */}
      <g className="gk-torso">
        <image href={gokuUrl(torsoFile)} x="0" y="0" width="500" height="500" />
      </g>

      {/* HEAD + EXPRESSION SPRITES + BASE/SSJ HAIR */}
      <g className="gk-head">
        <image href={gokuUrl(headFile)} x="0" y="0" width="500" height="500" />
        <image href={gokuUrl(`mouth-${mouth}.png`)} x="0" y="0" width="500" height="500" />

        <image
          className="gk-eyes-open"
          href={gokuUrl(`eyes-${eyes}.png`)}
          x="0"
          y="0"
          width="500"
          height="500"
        />
        {shouldBlink && (
          <image
            className="gk-eyes-closed"
            href={gokuUrl("eyes-closed.png")}
            x="0"
            y="0"
            width="500"
            height="500"
          />
        )}

        <g className="gk-hair">
          <image href={gokuUrl(hairFile)} x="0" y="0" width="500" height="500" />
        </g>
      </g>

      {/* WIDE POWER-UP ARMS LAYER */}
      {arms === "powerup" && (
        <>
          <g className="gk-arm-r">
            <image
              href={gokuUrl("arm-right-powerup.png")}
              x="0"
              y="0"
              width="500"
              height="500"
            />
          </g>
          <g className="gk-arm-l">
            <image
              href={gokuUrl("arm-left-powerup.png")}
              x="0"
              y="0"
              width="500"
              height="500"
            />
          </g>
        </>
      )}

      {/* FRONT SVG FX */}
      {fx === "kamehameha" && (
        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          <g className="gk-kame-orb">
            <circle cx="250" cy="448" r="64" fill="url(#gk-kame-glow)" />
            <circle cx="250" cy="448" r="24" fill="#FFFFFF" opacity="0.95" />
          </g>
          <g className="gk-kame-rings" style={{ transformOrigin: "250px 448px" }}>
            <ellipse
              cx="250"
              cy="448"
              rx="48"
              ry="20"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="3"
              strokeDasharray="24 12"
            />
            <ellipse
              cx="250"
              cy="448"
              rx="20"
              ry="48"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.8"
              strokeDasharray="18 14"
            />
          </g>
        </g>
      )}

      {fx === "flame" && (
        <g aria-hidden="true" style={{ pointerEvents: "none" }}>
          <g className="gk-flame-front">
            <path
              d="M78 392 C68 356, 80 332, 92 304 C94 332, 106 348, 102 388 Z"
              fill={fxSecondary}
              opacity="0.72"
            />
            <path
              d="M422 392 C432 356, 420 332, 408 304 C406 332, 394 348, 398 388 Z"
              fill={fxSecondary}
              opacity="0.72"
            />
          </g>
          <circle className="gk-spark-1" cx="106" cy="264" r="5" fill={fxSecondary} />
          <circle className="gk-spark-2" cx="394" cy="254" r="4.5" fill={fxColor} />
          <circle className="gk-spark-3" cx="252" cy="76" r="4" fill={fxSecondary} />
        </g>
      )}
    </svg>
  );
}
