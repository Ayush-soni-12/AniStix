import React from "react";
import type { StickerProps } from "../../types";

export const GitBotLove: React.FC<StickerProps> = ({
  size = 120,
  width,
  height,
  className = "",
  style,
  ...props
}) => {
  const finalWidth = width ?? size;
  const finalHeight = height ?? size;

  return (
    <svg
      width={finalWidth}
      height={finalHeight}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`anistix-neko-love ${className}`.trim()}
      style={style}
      aria-label="GitBotLove Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-love .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-love .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-love .cat-joy {transform-box:fill-box;transform-origin:50% 85%}
        .anistix-neko-love .heart-1 {transform-box:fill-box;transform-origin:center}
        .anistix-neko-love .heart-2 {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-love .cat-joy {animation:anistix-neko-love-loveBounce calc(1600ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-love .heart-1 {animation:anistix-neko-love-heartFloat calc(1600ms/var(--stix-speed, 1)) ease-out var(--stix-iterations, infinite)}
        .anistix-neko-love .heart-2 {animation:anistix-neko-love-heartFloat calc(1600ms/var(--stix-speed, 1)) ease-out calc(-800ms/var(--stix-speed, 1)) var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-love-loveBounce{0%,100%{transform:translateY(0px) scale(1)}50%{transform:translateY(-4px) scale(1.02)}}
        @keyframes anistix-neko-love-heartFloat{0%{transform:translateY(4px) scale(0.85);opacity:0.95}75%{transform:translateY(-14px) scale(1.1);opacity:0.25}100%{transform:translateY(4px) scale(0.85);opacity:0}}
      `}</style>
            <ellipse cx="118" cy="210" fill="#161824" opacity=".14" rx="62" ry="9"/>
      <g className="heart-1">
        <path fill="var(--stix-fx, #FF4D79)" d="M46 66c0-7 10-7 10 0 0-7 10-7 10 0 0 8-10 14-10 14s-10-6-10-14" className="ink-thin"/>
      </g>
      <g className="heart-2">
        <path fill="var(--stix-accent, #FACC15)" d="M174 56c0-6 8-6 8 0 0-6 8-6 8 0 0 7-8 12-8 12s-8-5-8-12" className="ink-thin"/>
      </g>
      <g className="cat-joy">
        <path fill="#f8fafc" d="M162 178c22 0 36-20 28-40-4-10-17-6-14 6 4 12-4 22-18 22Z" className="ink"/>
        <path fill="#23263a" d="M76 138c-8 20-6 46 2 52h80c8-6 10-32 2-52Z" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #FF4D79)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <ellipse cx="90" cy="118" fill="var(--stix-fx, #FF4D79)" opacity=".6" rx="7" ry="4"/>
        <ellipse cx="146" cy="118" fill="var(--stix-fx, #FF4D79)" opacity=".6" rx="7" ry="4"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M90 107q8-10 16 0"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M130 107q8-10 16 0"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="var(--stix-fx, #FF4D79)" d="M111 121q7 10 14 0Z" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-fx, #FF4D79)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-fx, #FF4D79)"/>
        <rect width="96" height="46" x="64" y="158" fill="#334155" className="ink" rx="7"/>
        <rect width="84" height="34" x="70" y="164" fill="#1e293b" rx="4"/>
        <path fill="var(--stix-fx, #FF4D79)" d="M104 176c0-6 8-6 8 0 0-6 8-6 8 0 0 7-8 13-8 13s-8-6-8-13"/>
        <rect width="128" height="8" x="56" y="200" fill="#475569" className="ink" rx="4"/>
        <ellipse cx="148" cy="176" fill="#fff" className="ink" rx="10" ry="8"/>
      </g>
    </svg>
  );
};