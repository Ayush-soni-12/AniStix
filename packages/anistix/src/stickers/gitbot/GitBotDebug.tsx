import React from "react";
import type { StickerProps } from "../../types";

export const GitBotDebug: React.FC<StickerProps> = ({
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
      className={`anistix-neko-debug ${className}`.trim()}
      style={style}
      aria-label="GitBotDebug Sticker"
      role="img"
      {...props}
    >
      <style>{`
        .anistix-neko-debug .ink {stroke:var(--stix-ink, #161824);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-debug .ink-thin {stroke:var(--stix-ink, #161824);stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
        .anistix-neko-debug .cat-lean {transform-box:fill-box;transform-origin:50% 90%}
        .anistix-neko-debug .lens {transform-box:fill-box;transform-origin:18% 72%}
        .anistix-neko-debug .bug {transform-box:fill-box;transform-origin:center}
        @media (prefers-reduced-motion: no-preference) {
        .anistix-neko-debug .cat-lean {animation:anistix-neko-debug-leanScan calc(2000ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-debug .lens {animation:anistix-neko-debug-sweepGlass calc(2000ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        .anistix-neko-debug .bug {animation:anistix-neko-debug-bugWiggle calc(650ms/var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)}
        }
        @keyframes anistix-neko-debug-leanScan{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
        @keyframes anistix-neko-debug-sweepGlass{0%,100%{transform:rotate(-10deg) translate(-3px,2px)}50%{transform:rotate(10deg) translate(4px,-3px)}}
        @keyframes anistix-neko-debug-bugWiggle{0%,100%{transform:translate(0px,0px) rotate(-6deg)}50%{transform:translate(2px,-3px) rotate(8deg)}}
      `}</style>
            <ellipse cx="110" cy="212" fill="#161824" opacity=".14" rx="48" ry="8.5"/>
      <g className="cat-lean">
        <path fill="#f8fafc" d="M72 178c-18-2-32-20-24-38 4-8 14-4 11 6s3 20 17 20Z" className="ink"/>
        <path fill="#1e2235" d="m90 186-2 18c0 4 12 4 12 0v-18Z" className="ink"/>
        <path fill="#1e2235" d="M120 186v18c0 4 12 4 12 0l-2-18Z" className="ink"/>
        <path fill="#23263a" d="M74 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z" className="ink"/>
        <line x1="98" x2="98" y1="142" y2="162" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <line x1="122" x2="122" y1="142" y2="162" stroke="var(--stix-secondary, #38BDF8)" strokeLinecap="round" strokeWidth="3"/>
        <path fill="#1e2235" d="m64 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" className="ink"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="67,64 64,44 84,55" className="ink-thin"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="153,64 156,44 136,55" className="ink-thin"/>
        <path fill="none" stroke="var(--stix-fx, #22D3EE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m99 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"/>
        <path fill="#fff" d="M70 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36" className="ink"/>
        <ellipse cx="82" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".52" rx="6.5" ry="3.8"/>
        <ellipse cx="138" cy="120" fill="var(--stix-primary, #FF6B9A)" opacity=".52" rx="6.5" ry="3.8"/>
        <circle cx="94" cy="106" r="7.5" fill="#161824"/>
        <circle cx="96" cy="104" r="2.6" fill="#fff"/>
        <circle cx="130" cy="106" r="7.5" fill="#161824"/>
        <circle cx="132" cy="104" r="2.6" fill="#fff"/>
        <polygon fill="var(--stix-primary, #FF6B9A)" points="110,118 106,114 114,114"/>
        <circle cx="110" cy="125" r="3.5" fill="var(--stix-primary, #FF6B9A)" className="ink-thin"/>
        <rect width="14" height="30" x="52" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="59" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <rect width="14" height="30" x="154" y="92" fill="#334155" className="ink" rx="7"/>
        <circle cx="161" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)"/>
        <g className="bug">
          <circle cx="186" cy="102" r="9" fill="var(--stix-primary, #FF6B9A)" className="ink-thin"/>
          <circle cx="186" cy="93" r="4.5" fill="#1e2235" className="ink-thin"/>
          <path stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="2.4" d="m177 98-6-3m5 9-6 1m25-7 6-3m-5 9 6 1"/>
        </g>
        <g className="lens">
          <path fill="none" stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="20" d="M144 152q18-9 30-24"/>
          <path fill="none" stroke="#23263a" strokeLinecap="round" strokeWidth="12" d="M144 152q18-9 30-24"/>
          <path stroke="var(--stix-ink, #161824)" strokeLinecap="round" strokeWidth="14" d="m168 152 11-28"/>
          <path stroke="#334155" strokeLinecap="round" strokeWidth="8" d="m168 152 11-28"/>
          <circle cx="173" cy="136" r="8" fill="#fff" className="ink"/>
          <circle cx="186" cy="100" r="24" fill="var(--stix-fx, #22D3EE)" fillOpacity=".24" stroke="var(--stix-accent, #FACC15)" strokeWidth="7"/>
          <circle cx="186" cy="100" r="27" fill="none" className="ink"/>
          <circle cx="186" cy="100" r="20" fill="none" className="ink-thin"/>
        </g>
      </g>
    </svg>
  );
};