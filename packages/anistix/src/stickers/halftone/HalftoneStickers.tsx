import React from "react";
import nyxArtwork from "../../assets/nyx.webp";
import snapArtwork from "../../assets/snap.webp";
import vexArtwork from "../../assets/vex.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

function resolveSrc(artwork: string | { src: string }) {
  return typeof artwork === "string" ? artwork : artwork.src;
}

export const vexSrc = resolveSrc(vexArtwork);
export const nyxSrc = resolveSrc(nyxArtwork);
export const snapSrc = resolveSrc(snapArtwork);

export function Vex(props: StickerProps) {
  return <RasterSticker src={vexSrc} label="Vex Sticker" {...props} />;
}

export function Nyx(props: StickerProps) {
  return <RasterSticker src={nyxSrc} label="Nyx Sticker" {...props} />;
}

export function Snap(props: StickerProps) {
  return <RasterSticker src={snapSrc} label="Snap Sticker" {...props} />;
}
