import React, { useId } from "react";
import artwork from "../../assets/arcane.webp";
import type { StickerProps } from "../../types";

export const arcaneSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function Arcane({
  size = 120,
  width = size,
  height = size,
  ...props
}: StickerProps) {
  const filterId = useId();

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Arcane Sticker"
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
        href={arcaneSrc}
        x="6"
        y="6"
        width="108"
        height="108"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}
