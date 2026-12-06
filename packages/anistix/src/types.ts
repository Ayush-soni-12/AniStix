import type { SVGProps } from "react";

export interface StickerProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  width?: number | string;
  height?: number | string;
}
