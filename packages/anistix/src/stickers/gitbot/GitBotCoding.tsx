import React from "react";
import type { StickerProps } from "../../types";

export const GitBotCoding: React.FC<StickerProps> = ({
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
      className={`anistix-neko-coding ${className}`.trim()}
      style={style}
      aria-label="GitBotCoding Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-coding .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-coding .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-coding .cat-bob {transform-box:fill-box;transform-origin:50% 85%}
        .anistix-neko-coding .tail-wag {transform-box:fill-box;transform-origin:15% 85%}
        .anistix-neko-coding .paw-l {transform-box:fill-box;transform-origin:center}
        .anistix-neko-coding .paw-r {transform-box:fill-box;transform-origin:center}
        .anistix-neko-coding .sparks {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-coding .cat-bob {animation:anistix-neko-coding-typeBob calc(1400ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coding .tail-wag {animation:anistix-neko-coding-tailSwish calc(1200ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coding .paw-l {animation:anistix-neko-coding-tapKeyL calc(340ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coding .paw-r {animation:anistix-neko-coding-tapKeyR calc(340ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coding .sparks {animation:anistix-neko-coding-popGlow calc(1400ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-coding-typeBob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-3px)}}
        @keyframes anistix-neko-coding-tailSwish{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(12deg)}}
        @keyframes anistix-neko-coding-tapKeyL{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}}
        @keyframes anistix-neko-coding-tapKeyR{0%,100%{transform:translateY(-5px)}50%{transform:translateY(0px)}}
        @keyframes anistix-neko-coding-popGlow{0%,100%{transform:scale(1);opacity:0.92}50%{transform:scale(1.12);opacity:0.5}}
      `}</style>
            <ellipse cx="118" cy="210" fill="#161824" opacity=".14" rx="62" ry="9"/>
      <g className="sparks">
        <path stroke="var(--stix-accent, #FACC15)" strokeLinecap="round" strokeWidth="5" d="m36 74 16 6M32 94h18"/>
      </g>
      <g className="tail-wag">
        <path fill="#f8fafc" d="M162 178c22 0 36-20 28-40-4-10-17-6-14 6 4 12-4 22-18 22Z" className="ink"/>
      </g>
      <g className="cat-bob">
        <path fill="#23263a" d="M76 138c-8 20-6 46 2 52h80c8-6 10-32 2-52Z" className="ink"/>
        <line x1="106" x2="106" y1="142" y2="160" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <line x1="130" x2="130" y1="142" y2="160" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <polygon fill="#a855f7" points="118,150 124,158 118,166 112,158" className="ink-thin"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #22D3EE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <path stroke="#94a3b8" strokeLinecap="round" strokeWidth="2.2" d="m72 112 12 2m-13 6h13m80-8-12 2m13 6h-13"/>
        <ellipse cx="90" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <ellipse cx="146" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M90 107q8-9 16 0"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M130 107q8-9 16 0"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,118 114,114 122,114"/>
        <path fill="none" d="M109 122q5 5 9-1 4 6 9 1" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="96" height="46" x="64" y="158" fill="#334155" className="ink" rx="7"/>
        <rect width="84" height="34" x="70" y="164" fill="#1e293b" rx="4"/>
        <path fill="none" stroke="var(--stix-fx, #22D3EE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.6" d="m98 175-8 6 8 6m11 2 6-16m11 2 8 6-8 6"/>
        <rect width="128" height="8" x="56" y="200" fill="#475569" className="ink" rx="4"/>
        <g className="paw-l">
          <ellipse cx="144" cy="172" fill="#fff" className="ink" rx="11" ry="8.5"/>
        </g>
        <g className="paw-r">
          <ellipse cx="166" cy="176" fill="#fff" className="ink" rx="10" ry="8"/>
        </g>
      </g>
    </svg>
  );
};