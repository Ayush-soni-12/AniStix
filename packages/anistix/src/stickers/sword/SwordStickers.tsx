import React from "react";
import kiriArtwork from "../../assets/kiri.webp";
import wraithArtwork from "../../assets/wraith.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

function resolveSrc(artwork: string | { src: string }) {
  return typeof artwork === "string" ? artwork : artwork.src;
}

export const kiriSrc = resolveSrc(kiriArtwork);
export const wraithSrc = resolveSrc(wraithArtwork);

export function Kiri(props: StickerProps) {
  return <RasterSticker src={kiriSrc} label="Kiri Sticker" {...props} />;
}

export function Wraith(props: StickerProps) {
  return <RasterSticker src={wraithSrc} label="Wraith Sticker" {...props} />;
}
