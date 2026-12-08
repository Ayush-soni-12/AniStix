import React from "react";
import type { StickerProps } from "../../types";

export const GitBotCoffee: React.FC<StickerProps> = ({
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
      className={`anistix-neko-coffee ${className}`.trim()}
      style={style}
      aria-label="GitBotCoffee Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-coffee .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-coffee .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-coffee .cozy-bob {transform-box:fill-box;transform-origin:50% 90%}
        .anistix-neko-coffee .tail-wag {transform-box:fill-box;transform-origin:15% 85%}
        .anistix-neko-coffee .steam-1 {transform-box:fill-box;transform-origin:center}
        .anistix-neko-coffee .steam-2 {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-coffee .cozy-bob {animation:anistix-neko-coffee-sipBob calc(2400ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coffee .tail-wag {animation:anistix-neko-coffee-gentleTail calc(2400ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-coffee .steam-1 {animation:anistix-neko-coffee-steamRise calc(2400ms/var(--stix-speed, 1)) ease-out var(--stix-iterations, infinite)}
        .anistix-neko-coffee .steam-2 {animation:anistix-neko-coffee-steamRise calc(2400ms/var(--stix-speed, 1)) ease-out calc(-1200ms/var(--stix-speed, 1)) var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-coffee-sipBob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-2.5px)}}
        @keyframes anistix-neko-coffee-gentleTail{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(8deg)}}
        @keyframes anistix-neko-coffee-steamRise{0%{transform:translateY(4px);opacity:0.2}45%{opacity:0.9}100%{transform:translateY(-16px);opacity:0}}
      `}</style>
            <ellipse cx="118" cy="212" fill="#161824" opacity=".14" rx="48" ry="8.5"/>
      <g className="cozy-bob">
        <g className="tail-wag">
          <path fill="#f8fafc" d="M158 180c24 0 38-22 30-42-4-10-17-6-14 6 4 12-4 24-18 24Z" className="ink"/>
        </g>
        <path fill="#1e2235" d="m98 186-2 18c0 4 12 4 12 0v-18Z" className="ink"/>
        <path fill="#1e2235" d="M128 186v18c0 4 12 4 12 0l-2-18Z" className="ink"/>
        <path fill="#23263a" d="M82 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #38BDF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <ellipse cx="90" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <ellipse cx="146" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M90 105q8 7 16 0"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M130 105q8 7 16 0"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,118 114,114 122,114"/>
        <path fill="none" d="M109 122q5 5 9-1 4 6 9 1" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <g className="steam-1">
          <path fill="none" stroke="var(--stix-fx, #38BDF8)" strokeLinecap="round" strokeWidth="3" d="M104 152q-5-8 0-15"/>
        </g>
        <g className="steam-2">
          <path fill="none" stroke="var(--stix-accent, #FACC15)" strokeLinecap="round" strokeWidth="3" d="M132 152q5-8 0-15"/>
        </g>
        <path fill="none" d="M136 168c10 0 10 16 0 16" className="ink"/>
        <rect width="38" height="34" x="98" y="158" fill="var(--stix-secondary, #38BDF8)" className="ink" rx="7"/>
        <path fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6" d="m111 172-5 4 5 4m5 1 3-10m4 1 5 4-5 4"/>
        <circle cx="96" cy="176" r="8" fill="#fff" className="ink"/>
        <circle cx="138" cy="176" r="8" fill="#fff" className="ink"/>
      </g>
    </svg>
  );
};