import React from "react";
import kiriArtwork from "../../assets/kiri.webp";
import nyxArtwork from "../../assets/nyx.webp";
import seraphArtwork from "../../assets/seraph.webp";
import snapArtwork from "../../assets/snap.webp";
import vexArtwork from "../../assets/vex.webp";
import wraithArtwork from "../../assets/wraith.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

function resolveSrc(artwork: string | { src: string }) {
  return typeof artwork === "string" ? artwork : artwork.src;
}

export const vexSrc = resolveSrc(vexArtwork);
export const nyxSrc = resolveSrc(nyxArtwork);
export const snapSrc = resolveSrc(snapArtwork);
export const kiriSrc = resolveSrc(kiriArtwork);
export const wraithSrc = resolveSrc(wraithArtwork);
export const seraphSrc = resolveSrc(seraphArtwork);

export function Vex(props: StickerProps) {
  return <RasterSticker src={vexSrc} label="Vex Sticker" {...props} />;
}

export function Nyx(props: StickerProps) {
  return <RasterSticker src={nyxSrc} label="Nyx Sticker" {...props} />;
}

export function Snap(props: StickerProps) {
  return <RasterSticker src={snapSrc} label="Snap Sticker" {...props} />;
}

export function Kiri(props: StickerProps) {
  return <RasterSticker src={kiriSrc} label="Kiri Sticker" {...props} />;
}

export function Wraith(props: StickerProps) {
  return <RasterSticker src={wraithSrc} label="Wraith Sticker" {...props} />;
}

export function Seraph(props: StickerProps) {
  return <RasterSticker src={seraphSrc} label="Seraph Sticker" {...props} />;
}

