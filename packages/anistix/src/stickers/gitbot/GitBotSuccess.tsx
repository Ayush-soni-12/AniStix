import React from "react";
import type { StickerProps } from "../../types";

export const GitBotSuccess: React.FC<StickerProps> = ({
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
      className={`anistix-neko-success ${className}`.trim()}
      style={style}
      aria-label="GitBotSuccess Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-success .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-success .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-success .hop {transform-box:fill-box;transform-origin:50% 90%}
        .anistix-neko-success .tail-wag {transform-box:fill-box;transform-origin:15% 85%}
        .anistix-neko-success .star {transform-box:fill-box;transform-origin:center}
        .anistix-neko-success .check-badge {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-success .hop {animation:anistix-neko-success-joyHop calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-success .tail-wag {animation:anistix-neko-success-tailSwish calc(800ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-success .star {animation:anistix-neko-success-starTwinkle calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-success .check-badge {animation:anistix-neko-success-badgeBounce calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-success-joyHop{0%,100%{transform:translateY(0px) scale(1)}45%{transform:translateY(-9px) scale(1.03)}}
        @keyframes anistix-neko-success-tailSwish{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(16deg)}}
        @keyframes anistix-neko-success-starTwinkle{0%,100%{transform:scale(1) rotate(0deg);opacity:0.95}50%{transform:scale(0.6) rotate(22deg);opacity:0.45}}
        @keyframes anistix-neko-success-badgeBounce{0%,100%{transform:scale(1)}45%{transform:scale(1.12)}}
      `}</style>
            <ellipse cx="118" cy="212" fill="#161824" opacity=".14" rx="48" ry="8.5"/>
      <g className="star">
        <path fill="var(--stix-accent, #FACC15)" stroke="var(--stix-ink, #161824)" strokeLinejoin="round" strokeWidth="2.4" d="m44 82 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>
      </g>
      <g className="check-badge">
        <circle cx="188" cy="64" r="20" fill="var(--stix-fx, #10B981)" className="ink"/>
        <path fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" d="m178 65 7 7 14-15"/>
      </g>
      <g className="hop">
        <g className="tail-wag">
          <path fill="#f8fafc" d="M158 178c24 0 38-22 30-42-4-10-17-6-14 6 4 12-4 24-18 24Z" className="ink"/>
        </g>
        <path fill="#1e2235" d="m98 186-2 18c0 4 12 4 12 0v-18Z" className="ink"/>
        <path fill="#1e2235" d="M128 186v18c0 4 12 4 12 0l-2-18Z" className="ink"/>
        <path fill="#23263a" d="M82 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z" className="ink"/>
        <line x1="106" x2="106" y1="142" y2="162" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <line x1="130" x2="130" y1="142" y2="162" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <polygon fill="#a855f7" points="118,152 124,160 118,168 112,160" className="ink-thin"/>
        <path fill="#23263a" d="M82 146c-18-8-26-24-20-36 5-6 14-2 12 10" className="ink"/>
        <circle cx="66" cy="108" r="8.5" fill="#fff" className="ink"/>
        <path fill="#23263a" d="M154 146c18-8 26-24 20-36-5-6-14-2-12 10" className="ink"/>
        <circle cx="170" cy="108" r="8.5" fill="#fff" className="ink"/>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <ellipse cx="90" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".6" rx="6.5" ry="3.8"/>
        <ellipse cx="146" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".6" rx="6.5" ry="3.8"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M90 107q8-11 16 0"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M130 107q8-11 16 0"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="var(--stix-primary, #FF6B9A)" d="M110 121q8 13 16 0Z" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
      </g>
    </svg>
  );
};