import React from "react";
import type { StickerProps } from "../../types";

export const GitBotWave: React.FC<StickerProps> = ({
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
      className={`anistix-neko-wave ${className}`.trim()}
      style={style}
      aria-label="GitBotWave Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-wave .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-wave .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-wave .cat-bob {transform-box:fill-box;transform-origin:50% 90%}
        .anistix-neko-wave .wave-paw {transform-box:fill-box;transform-origin:20% 80%}
        .anistix-neko-wave .tail-wag {transform-box:fill-box;transform-origin:15% 85%}
        .anistix-neko-wave .spark {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-wave .cat-bob {animation:anistix-neko-wave-greetBob calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-wave .wave-paw {animation:anistix-neko-wave-pawWave calc(750ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-wave .tail-wag {animation:anistix-neko-wave-tailSwish calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-wave .spark {animation:anistix-neko-wave-twinkle calc(1500ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-wave-greetBob{0%,100%{transform:translateY(0px)}50%{transform:translateY(-4px)}}
        @keyframes anistix-neko-wave-pawWave{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(15deg)}}
        @keyframes anistix-neko-wave-tailSwish{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(10deg)}}
        @keyframes anistix-neko-wave-twinkle{0%,100%{transform:scale(1) rotate(0deg);opacity:0.95}50%{transform:scale(0.6) rotate(20deg);opacity:0.45}}
      `}</style>
            <ellipse cx="118" cy="212" fill="#161824" opacity=".14" rx="52" ry="8.5"/>
      <g className="spark">
        <path fill="var(--stix-accent, #FACC15)" d="m46 72 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" className="ink-thin"/>
      </g>
      <g className="tail-wag">
        <path fill="#f8fafc" d="M158 180c24 0 38-22 30-42-4-10-17-6-14 6 4 12-4 24-18 24Z" className="ink"/>
      </g>
      <g className="cat-bob">
        <path fill="#1e2235" d="m98 186-2 18c0 4 12 4 12 0v-18Z" className="ink"/>
        <path fill="#1e2235" d="M128 186v18c0 4 12 4 12 0l-2-18Z" className="ink"/>
        <path fill="#23263a" d="M82 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z" className="ink"/>
        <path fill="none" stroke="var(--stix-fx, #38BDF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 158-7 6 7 6m9 2 4-16m9 2 7 6-7 6"/>
        <path fill="#23263a" d="M82 146c-16 8-16 22-6 28l8-6" className="ink"/>
        <circle cx="77" cy="173" r="7.5" fill="#fff" className="ink-thin"/>
        <g className="wave-paw">
          <path fill="#23263a" d="M152 144c22-10 32-30 26-48l-14 4c4 12-2 26-16 34Z" className="ink"/>
          <circle cx="172" cy="96" r="8.5" fill="#fff" className="ink-thin"/>
        </g>
        <path fill="#1e2235" d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="75,64 72,44 92,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="161,64 164,44 144,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #38BDF8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <ellipse cx="90" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <ellipse cx="146" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".55" rx="6.5" ry="3.8"/>
        <circle cx="98" cy="105" r="5" fill="#161824"/>
        <circle cx="96.5" cy="103" r="1.8" fill="#fff"/>
        <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="4" d="M130 107q8-9 16 0"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="118,117 114,113 122,113"/>
        <path fill="var(--stix-primary, #FF6B9A)" d="M111 121q7 11 14 0Z" className="ink-thin"/>
        <rect width="14" height="30" x="60" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="14" height="30" x="162" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
      </g>
    </svg>
  );
};