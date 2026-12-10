import React, { useId } from "react";
import type { StickerProps } from "../types";

interface RasterStickerProps extends StickerProps {
  src: string;
  label: string;
}

/**
 * Shared SVG wrapper for raster (.webp) stickers with a die-cut white outline.
 */
export function RasterSticker({
  src,
  label,
  size = 120,
  width = size,
  height = size,
  ...props
}: RasterStickerProps) {
  const filterId = useId();

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      {...props}
    >
      <defs>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius="3"
            result="dilated"
          />
          <feFlood floodColor="#ffffff" floodOpacity="1" result="white" />
          <feComposite
            in="white"
            in2="dilated"
            operator="in"
            result="outline"
          />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <image
        href={src}
        x="6"
        y="6"
        width="108"
        height="108"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}
