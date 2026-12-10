import React from "react";
import artwork from "../../assets/jinx.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const jinxSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function Jinx(props: StickerProps) {
  return <RasterSticker src={jinxSrc} label="Jinx Sticker" {...props} />;
}

