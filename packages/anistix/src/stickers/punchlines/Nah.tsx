import React from "react";
import artwork from "../../assets/nah.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const nahSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function Nah(props: StickerProps) {
  return <RasterSticker src={nahSrc} label="Nah Sticker" {...props} />;
}
