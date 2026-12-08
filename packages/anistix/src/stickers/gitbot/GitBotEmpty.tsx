import React from "react";
import type { StickerProps } from "../../types";

export const GitBotEmpty: React.FC<StickerProps> = ({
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
      className={`anistix-neko-empty ${className}`.trim()}
      style={style}
      aria-label="GitBotEmpty Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-empty .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-empty .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-empty .cat-peek {transform-box:fill-box;transform-origin:50% 90%}
        .anistix-neko-empty .q-bob {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-empty .cat-peek {animation:anistix-neko-empty-peekTilt calc(2000ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-empty .q-bob {animation:anistix-neko-empty-qFloat calc(1600ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-empty-peekTilt{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(4deg)}}
        @keyframes anistix-neko-empty-qFloat{0%,100%{transform:translateY(0px) rotate(-4deg)}50%{transform:translateY(-6px) rotate(6deg)}}
      `}</style>
            <ellipse cx="118" cy="212" fill="#161824" opacity=".14" rx="60" ry="8.5"/>
      <g className="q-bob">
        <path fill="none" stroke="var(--stix-fx, #FACC15)" strokeLinecap="round" strokeWidth="5.5" d="M180 42c0-10 18-10 18 2 0 8-10 9-10 17"/>
        <circle cx="188" cy="71" r="3.5" fill="var(--stix-fx, #FACC15)"/>
      </g>
      <g className="cat-peek">
        <path fill="#f8fafc" d="M162 176c22 0 36-20 28-40-4-10-17-6-14 6 4 12-4 22-18 22Z" className="ink"/>
        <path fill="#23263a" d="M76 138c-8 20-6 46 2 52h80c8-6 10-32 2-52Z" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #FACC15)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <circle cx="98" cy="105" r="4.8" fill="#161824"/>
        <circle cx="138" cy="105" r="3" fill="#161824"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="3" d="m90 95 16 2m24-1 16-5"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="none" d="M110 124q4-3 8 0t8 0" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #D97706)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #D97706)"/>
        <polygon fill="var(--stix-secondary, #D97706)" points="72,162 164,162 158,204 78,204" className="ink"/>
        <polygon fill="#f59e0b" points="72,162 58,150 96,150 104,162" className="ink-thin"/>
        <polygon fill="#f59e0b" points="164,162 178,150 140,150 132,162" className="ink-thin"/>
        <circle cx="82" cy="164" r="8" fill="#fff" className="ink"/>
        <circle cx="154" cy="164" r="8" fill="#fff" className="ink"/>
      </g>
    </svg>
  );
};