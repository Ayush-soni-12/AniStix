import React from "react";
import type { StickerProps } from "../../types";

export const GitBotLock: React.FC<StickerProps> = ({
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
      className={`anistix-neko-lock ${className}`.trim()}
      style={style}
      aria-label="GitBotLock Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-lock .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-lock .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-lock .cat-guard {transform-box:fill-box;transform-origin:50% 85%}
        .anistix-neko-lock .lock-pulse {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-lock .cat-guard {animation:anistix-neko-lock-guardBob calc(1600ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-lock .lock-pulse {animation:anistix-neko-lock-lockGlow calc(1600ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-lock-guardBob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-3px)}}
        @keyframes anistix-neko-lock-lockGlow{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
      `}</style>
            <ellipse cx="118" cy="210" fill="#161824" opacity=".14" rx="62" ry="9"/>
      <g className="cat-guard">
        <path fill="#f8fafc" d="M162 178c22 0 36-20 28-40-4-10-17-6-14 6 4 12-4 22-18 22Z" className="ink"/>
        <path fill="#23263a" d="M76 138c-8 20-6 46 2 52h80c8-6 10-32 2-52Z" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #FACC15)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="3.4" d="m88 94 18 5m42-5-18 5"/>
        <circle cx="98" cy="106" r="4.5" fill="#161824"/>
        <circle cx="138" cy="106" r="4.5" fill="#161824"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="none" d="M111 124h14" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-fx, #FACC15)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-fx, #FACC15)"/>
        <rect width="96" height="46" x="64" y="158" fill="#334155" className="ink" rx="7"/>
        <rect width="84" height="34" x="70" y="164" fill="#1e293b" rx="4"/>
        <g className="lock-pulse">
          <path fill="none" stroke="var(--stix-fx, #FACC15)" strokeLinecap="round" strokeWidth="3.2" d="M107 177v-5c0-4 10-4 10 0v5"/>
          <rect width="18" height="14" x="103" y="177" fill="var(--stix-fx, #FACC15)" className="ink-thin" rx="3.5"/>
          <circle cx="112" cy="184" r="2" fill="#161824"/>
        </g>
        <rect width="128" height="8" x="56" y="200" fill="#475569" className="ink" rx="4"/>
        <ellipse cx="64" cy="182" fill="#fff" className="ink" rx="9" ry="7.5"/>
        <ellipse cx="160" cy="182" fill="#fff" className="ink" rx="9" ry="7.5"/>
      </g>
    </svg>
  );
};