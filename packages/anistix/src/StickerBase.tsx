"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SVGAttributes,
} from "react";
import {
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  normalizeStickerSpeed,
  resolveStickerIterations,
} from "./runtime";
import type { StickerOptions, StickerTrigger } from "./types";

export interface StickerProps
  extends StickerOptions,
    Omit<
      SVGAttributes<SVGSVGElement>,
      "children" | "color" | "width" | "height" | "speed"
    > {}

export interface StickerBaseProps extends StickerProps {
  stickerId: string;
  viewBox: string;
  defaultDurationMs: number;
  defaultTrigger?: StickerTrigger;
  children: ReactNode;
}

export function StickerBase({
  stickerId,
  viewBox,
  defaultDurationMs,
  defaultTrigger = "loop",
  size = 120,
  speed = 1,
  loop,
  trigger = defaultTrigger,
  reducedMotion = "auto",
  palette,
  label,
  decorative,
  playing,
  replayKey,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onClick,
  onKeyDown,
  children,
  ...svgRest
}: StickerBaseProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isClickActive, setIsClickActive] = useState(false);
  const [clickNonce, setClickNonce] = useState(0);
  const [isInView, setIsInView] = useState(false);

  const safeSpeed = normalizeStickerSpeed(speed);
  const isLooping = resolveStickerIterations(trigger, loop) === "infinite";

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) {
        clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (trigger !== "inView") return;
    const node = svgRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (!isLooping) {
              observer.disconnect();
            }
          } else if (isLooping) {
            setIsInView(false);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger, isLooping]);

  const triggerClickPlay = useCallback(() => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }
    setClickNonce((n) => n + 1);
    setIsClickActive(true);

    if (!isLooping) {
      const cycleMs = Math.ceil(defaultDurationMs / safeSpeed) + 60;
      clickTimerRef.current = setTimeout(() => {
        setIsClickActive(false);
      }, cycleMs);
    }
  }, [defaultDurationMs, isLooping, safeSpeed]);

  const handleMouseEnter = (e: MouseEvent<SVGSVGElement>) => {
    if (trigger === "hover") setIsHovered(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: MouseEvent<SVGSVGElement>) => {
    if (trigger === "hover") setIsHovered(false);
    onMouseLeave?.(e);
  };

  const handleFocus = (e: React.FocusEvent<SVGSVGElement>) => {
    if (trigger === "hover") setIsHovered(true);
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<SVGSVGElement>) => {
    if (trigger === "hover") setIsHovered(false);
    onBlur?.(e);
  };

  const handleClick = (e: MouseEvent<SVGSVGElement>) => {
    if (trigger === "click") {
      if (isLooping && isClickActive) {
        setIsClickActive(false);
      } else {
        triggerClickPlay();
      }
    }
    onClick?.(e);
  };

  const handleKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if (trigger === "click" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      if (isLooping && isClickActive) {
        setIsClickActive(false);
      } else {
        triggerClickPlay();
      }
    }
    onKeyDown?.(e);
  };

  let derivedPlaying = false;
  if (typeof playing === "boolean") {
    derivedPlaying = playing;
  } else if (trigger === "loop" || trigger === "mount") {
    derivedPlaying = true;
  } else if (trigger === "hover") {
    derivedPlaying = isHovered;
  } else if (trigger === "click") {
    derivedPlaying = isClickActive;
  } else if (trigger === "inView") {
    derivedPlaying = isInView;
  }

  const cssVars = computeStickerCssVars({
    speed: safeSpeed,
    loop,
    trigger,
    palette,
  });

  const resolvedSize = normalizeStickerSize(size);
  const a11yProps = computeStickerA11y({ label, decorative });
  const isInteractiveClick =
    trigger === "click" && a11yProps["aria-hidden"] !== true;

  const animGroupKey = `${replayKey ?? 0}-${clickNonce}`;
  const combinedClassName = [
    "anistix-sticker",
    `anistix-${stickerId}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={resolvedSize}
      height={resolvedSize}
      className={combinedClassName}
      style={
        {
          display: "inline-block",
          flexShrink: 0,
          verticalAlign: "middle",
          cursor: trigger === "click" ? "pointer" : undefined,
          ...cssVars,
          ...style,
        } as CSSProperties
      }
      data-stix-id={stickerId}
      data-stix-trigger={trigger}
      data-stix-state={derivedPlaying ? "playing" : "idle"}
      data-stix-rm={reducedMotion}
      tabIndex={isInteractiveClick ? 0 : svgRest.tabIndex}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...a11yProps}
      {...svgRest}
    >
      <g key={animGroupKey} data-stix-stage="">
        {children}
      </g>
    </svg>
  );
}
