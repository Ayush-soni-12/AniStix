import React from "react";
import artwork from "../assets/blue-halftone.webp";
import type { StickerProps } from "../types";

export const blueHalftoneSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function BlueHalftone({
  size = 120,
  width = size,
  height = size,
  ...props
}: StickerProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 1 1"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Blue Halftone Sticker"
      {...props}
    >
      <image href={blueHalftoneSrc} width="1" height="1" />
    </svg>
  );
}
