import type { SVGProps } from "react";

export interface StickerProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export * from "./stickers";
