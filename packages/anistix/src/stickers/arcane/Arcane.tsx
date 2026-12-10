import React from "react";
import artwork from "../../assets/arcane.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const arcaneSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function Arcane(props: StickerProps) {
  return <RasterSticker src={arcaneSrc} label="Arcane Sticker" {...props} />;
}
