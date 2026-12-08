import React from "react";
import artwork from "../assets/arcane.webp";
import type { StickerProps } from "../types";

export const arcaneSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function Arcane({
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
      aria-label="Arcane Sticker"
      {...props}
    >
      <image href={arcaneSrc} width="1" height="1" />
    </svg>
  );
}
