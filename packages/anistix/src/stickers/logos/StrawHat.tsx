import React from "react";
import artwork from "../../assets/straw-hat.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const strawHatSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function StrawHat(props: StickerProps) {
  return (
    <RasterSticker src={strawHatSrc} label="Straw Hat Sticker" {...props} />
  );
}
