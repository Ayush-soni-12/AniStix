import React from "react";
import type { StickerProps } from "../../types";

export const GitBotError: React.FC<StickerProps> = ({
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
      className={`anistix-neko-error ${className}`.trim()}
      style={style}
      aria-label="GitBotError Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-error .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-error .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-error .panic-shake {transform-box:fill-box;transform-origin:50% 85%}
        .anistix-neko-error .x-flash {transform-box:fill-box;transform-origin:center}
        .anistix-neko-error .alert-pop {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-error .panic-shake {animation:anistix-neko-error-GitBotPanic calc(950ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-error .x-flash {animation:anistix-neko-error-errFlash calc(950ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-error .alert-pop {animation:anistix-neko-error-zapAlert calc(950ms/var(--stix-speed, 1)) ease-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-error-GitBotPanic{0%,100%{transform:translate(0px,0px)}22%{transform:translate(-3px,-1px)}44%{transform:translate(3px,1px)}66%{transform:translate(-2px,1px)}}
        @keyframes anistix-neko-error-errFlash{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.16);opacity:0.65}}
        @keyframes anistix-neko-error-zapAlert{0%,100%{transform:scale(1);opacity:0.95}50%{transform:scale(1.14);opacity:0.45}}
      `}</style>
            <ellipse cx="118" cy="210" fill="#161824" opacity=".14" rx="62" ry="9"/>
      <g className="alert-pop">
        <path stroke="var(--stix-fx, #EF4444)" strokeLinecap="round" strokeWidth="6" d="m188 38-6 18"/>
        <circle cx="180" cy="66" r="3.5" fill="var(--stix-fx, #EF4444)"/>
        <path stroke="var(--stix-fx, #EF4444)" strokeLinecap="round" strokeWidth="4.5" d="m40 62 14 8M36 82l16 2"/>
      </g>
      <g className="panic-shake">
        <path fill="#f8fafc" d="M164 176c22-2 34-24 24-42-5-9-17-4-13 8s-3 22-17 22Z" className="ink"/>
        <path fill="#23263a" d="M76 138c-8 20-6 46 2 52h80c8-6 10-32 2-52Z" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="m88 101 16 5-16 6"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="m148 101-16 5 16 6"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="var(--stix-fx, #EF4444)" d="M108 126q10-9 20 0-10 10-20 0" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-fx, #EF4444)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-fx, #EF4444)"/>
        <circle cx="62" cy="156" r="8" fill="#fff" className="ink"/>
        <circle cx="170" cy="166" r="8" fill="#fff" className="ink"/>
        <rect width="96" height="46" x="64" y="158" fill="#334155" className="ink" rx="7"/>
        <rect width="84" height="34" x="70" y="164" fill="#1e293b" rx="4"/>
        <g className="x-flash">
          <path stroke="var(--stix-fx, #EF4444)" strokeLinecap="round" strokeWidth="6" d="m102 171 20 20m0-20-20 20"/>
        </g>
        <rect width="128" height="8" x="56" y="200" fill="#475569" className="ink" rx="4"/>
      </g>
    </svg>
  );
};