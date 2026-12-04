"use client";

import type { CSSProperties } from "react";
import {
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  type ReducedMotionMode,
  type StickerTrigger,
} from "@anistix/core";

export type RigV2Eyes = "calm" | "angry" | "shock" | "blink";
export type RigV2Mouth = "smirk" | "tense" | "laugh";
export type RigV2Arms = "idle" | "writing";
export type RigV2Fx = "none" | "menacing" | "writing" | "shock" | "lightning";

export interface ModularLightRigStickerProps {
  eyes?: RigV2Eyes;
  mouth?: RigV2Mouth;
  arms?: RigV2Arms;
  fx?: RigV2Fx;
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

const MODULAR_CSS = `
.anistix-rig-v2 .v2-torso {
  transform-origin: 250px 470px;
}
.anistix-rig-v2 .v2-head {
  transform-origin: 250px 212px;
}
.anistix-rig-v2 .v2-hair {
  transform-origin: 250px 115px;
}
.anistix-rig-v2 .v2-arm-pen {
  transform-origin: 138px 366px;
}
.anistix-rig-v2 .v2-arm-book {
  transform-origin: 268px 404px;
}
.anistix-rig-v2 .v2-eyes-open {
  opacity: 1;
}
.anistix-rig-v2 .v2-eyes-closed {
  opacity: 0;
}
.anistix-rig-v2 .v2-fx-aura,
.anistix-rig-v2 .v2-fx-bolt,
.anistix-rig-v2 .v2-fx-glint {
  transform-box: fill-box;
  transform-origin: center;
}
.anistix-rig-v2 .v2-fx-pen-spark {
  transform-origin: 282px 340px;
}

@media (prefers-reduced-motion: no-preference) {
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-torso {
    animation: v2Breathe calc(2600ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-head {
    animation: v2HeadAct calc(2600ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-hair {
    animation: v2HairSway calc(2200ms / var(--stix-speed, 1)) ease-in-out calc(-240ms / var(--stix-speed, 1)) infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-arm-pen {
    animation: v2PenWrite calc(900ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-arm-book {
    animation: v2BookHold calc(1800ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .v2-eyes-open {
    animation: v2EyesOpen calc(3200ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"][data-blink="true"] .v2-eyes-closed {
    animation: v2EyesClosed calc(3200ms / var(--stix-speed, 1)) steps(1, end) infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-fx-aura {
    animation: v2Aura calc(1800ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-fx-bolt {
    animation: v2Bolt calc(1100ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-fx-glint {
    animation: v2Glint calc(2000ms / var(--stix-speed, 1)) ease-in-out infinite;
  }
  .anistix-rig-v2[data-stix-state="playing"][data-stix-rm="auto"] .v2-fx-pen-spark {
    animation: v2PenSpark calc(750ms / var(--stix-speed, 1)) ease-out infinite;
  }
}

@keyframes v2Breathe {
  0%, 100% { transform: translateY(0px) scaleY(1); }
  50% { transform: translateY(-1.5px) scaleY(1.016); }
}
@keyframes v2HeadAct {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-3px) rotate(-2.5deg); }
}
@keyframes v2HairSway {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-1.2deg); }
}
@keyframes v2PenWrite {
  0%, 100% { transform: rotate(0deg) translate(0px, 0px); }
  30% { transform: rotate(-1.6deg) translate(1.5px, -1.5px); }
  65% { transform: rotate(1.2deg) translate(-1px, 1px); }
}
@keyframes v2BookHold {
  0%, 100% { transform: rotate(0deg) translateY(0px); }
  50% { transform: rotate(0.8deg) translateY(-1px); }
}
@keyframes v2EyesOpen {
  0%, 45%, 52%, 100% { opacity: 1; }
  46%, 51% { opacity: 0; }
}
@keyframes v2EyesClosed {
  0%, 45%, 52%, 100% { opacity: 0; }
  46%, 51% { opacity: 1; }
}
@keyframes v2Aura {
  0%, 100% { transform: scale(0.97); opacity: 0.55; }
  50% { transform: scale(1.07); opacity: 0.88; }
}
@keyframes v2Bolt {
  0%, 100% { transform: scale(1); opacity: 0.92; }
  50% { transform: scale(1.06); opacity: 0.45; }
}
@keyframes v2Glint {
  0%, 100% { transform: scale(0.75) rotate(0deg); opacity: 0.72; }
  50% { transform: scale(1.22) rotate(18deg); opacity: 1; }
}
@keyframes v2PenSpark {
  0%, 100% { transform: scale(0.75) rotate(0deg); opacity: 0.95; }
  55% { transform: scale(1.25) rotate(24deg); opacity: 0.45; }
}
`;

export function ModularLightRigSticker({
  eyes = "calm",
  mouth = "smirk",
  arms = "writing",
  fx = "writing",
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
}: ModularLightRigStickerProps) {
  const cssVars = computeStickerCssVars({
    speed,
    trigger,
    palette: { fx: fxColor, accent: fxSecondary },
  });
  const a11yProps = computeStickerA11y({ label, decorative });
  const resolvedSize = normalizeStickerSize(size);
  const v2Url = (file: string) => `/api/prototype/rig-v2/${file}`;
  const shouldBlink = autoBlink && eyes !== "blink";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={resolvedSize}
      height={resolvedSize}
      className={["anistix-rig-v2", className].filter(Boolean).join(" ")}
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
        <radialGradient id="v2-aura-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={fxColor} stopOpacity="0.45" />
          <stop offset="65%" stopColor={fxColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor={fxColor} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="v2-glint-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="45%" stopColor={fxColor} stopOpacity="0.85" />
          <stop offset="100%" stopColor={fxColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      <style dangerouslySetInnerHTML={{ __html: MODULAR_CSS }} />

      {/* BACK SVG FX */}
      {fx !== "none" && (
        <g aria-hidden="true">
          <circle
            className="v2-fx-aura"
            cx="250"
            cy="240"
            r="210"
            fill="url(#v2-aura-grad)"
          />
          {fx === "menacing" && (
            <circle
              className="v2-fx-aura"
              cx="250"
              cy="220"
              r="180"
              fill="none"
              stroke={fxColor}
              strokeWidth="2.5"
              strokeDasharray="16 12"
              opacity="0.45"
            />
          )}
          {fx === "writing" && (
            <g className="v2-fx-bolt" opacity="0.65">
              <line x1="48" y1="86" x2="148" y2="150" stroke={fxColor} strokeWidth="4" strokeLinecap="round" />
              <line x1="36" y1="158" x2="128" y2="196" stroke={fxSecondary} strokeWidth="3" strokeLinecap="round" />
              <line x1="452" y1="92" x2="358" y2="152" stroke={fxColor} strokeWidth="4" strokeLinecap="round" />
              <line x1="462" y1="184" x2="380" y2="216" stroke={fxSecondary} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {fx === "shock" && (
            <g className="v2-fx-bolt">
              <path
                d="M250 22 L272 78 L334 40 L318 102 L396 82 L354 142 L432 158 L374 202 L436 250 L368 268 L376 336 L316 318 L250 396 L184 318 L124 336 L132 268 L64 250 L126 202 L68 158 L146 142 L104 82 L182 102 L166 40 L228 78 Z"
                fill={fxColor}
                opacity="0.18"
                stroke={fxColor}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          )}
          {fx === "lightning" && (
            <g className="v2-fx-bolt">
              <path
                d="M84 44 L120 114 L94 126 L140 202 L112 148 L136 134 Z"
                fill={fxSecondary}
                stroke={fxColor}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M416 44 L376 114 L400 126 L356 202 L382 148 L360 134 Z"
                fill={fxSecondary}
                stroke={fxColor}
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      )}

      {/* TORSO LAYER */}
      <g className="v2-torso">
        <image
          href={v2Url(arms === "idle" ? "torso-idle.png" : "torso-writing.png")}
          x="0"
          y="0"
          width="500"
          height="500"
        />
      </g>

      {/* HEAD + EXPRESSION SPRITES + BANGS OVERLAY */}
      <g className="v2-head">
        <image href={v2Url("head-base.png")} x="0" y="0" width="500" height="500" />

        {/* Swappable Mouth & Nose */}
        <image
          href={v2Url(`mouth-${mouth}.png`)}
          x="0"
          y="0"
          width="500"
          height="500"
        />

        {/* Swappable Eyes + Real Sprite Auto-Blink */}
        <image
          className="v2-eyes-open"
          href={v2Url(`eyes-${eyes}.png`)}
          x="0"
          y="0"
          width="500"
          height="500"
        />
        {shouldBlink && (
          <image
            className="v2-eyes-closed"
            href={v2Url("eyes-blink.png")}
            x="0"
            y="0"
            width="500"
            height="500"
          />
        )}

        {/* Front Hair Bangs & Crown (sits in front of eyes) */}
        <g className="v2-hair">
          <image href={v2Url("hair-top.png")} x="0" y="0" width="500" height="500" />
        </g>

        {/* Eye glint when lightning/menacing FX is active */}
        {(fx === "menacing" || fx === "lightning") && (
          <g className="v2-fx-glint" aria-hidden="true">
            <circle cx="277" cy="130" r="14" fill="url(#v2-glint-grad)" opacity="0.7" />
            <path
              d="M277 112 L279.5 127.5 L295 130 L279.5 132.5 L277 148 L274.5 132.5 L259 130 L274.5 127.5 Z"
              fill="#FFFFFF"
              stroke={fxColor}
              strokeWidth="1.2"
            />
          </g>
        )}
      </g>

      {/* SEPARATE ARMS WHEN IN WRITING MODE */}
      {arms === "writing" && (
        <>
          <g className="v2-arm-book">
            <image
              href={v2Url("arm-left-book.png")}
              x="0"
              y="0"
              width="500"
              height="500"
            />
          </g>
          <g className="v2-arm-pen">
            <image
              href={v2Url("arm-right-pen.png")}
              x="0"
              y="0"
              width="500"
              height="500"
            />
            {fx === "writing" && (
              <g className="v2-fx-pen-spark" aria-hidden="true">
                <circle cx="282" cy="340" r="14" fill="url(#v2-glint-grad)" opacity="0.75" />
                <path
                  d="M282 322 L285 337 L300 340 L285 343 L282 358 L279 343 L264 340 L279 337 Z"
                  fill="#FFFFFF"
                  stroke={fxSecondary}
                  strokeWidth="1.6"
                />
              </g>
            )}
          </g>
        </>
      )}
    </svg>
  );
}

