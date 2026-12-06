import type { ComponentType } from "react";
import {
  NekoCoding,
  NekoCoffee,
  NekoCompiling,
  NekoDebug,
  NekoEmpty,
  NekoError,
  NekoLock,
  NekoLove,
  NekoSuccess,
  NekoWave,
  type StickerProps,
} from "@anistix/react";

export const STICKER_COMPONENTS: Record<string, ComponentType<StickerProps>> = {
  "neko-wave": NekoWave,
  "neko-coding": NekoCoding,
  "neko-compiling": NekoCompiling,
  "neko-success": NekoSuccess,
  "neko-error": NekoError,
  "neko-debug": NekoDebug,
  "neko-coffee": NekoCoffee,
  "neko-lock": NekoLock,
  "neko-empty": NekoEmpty,
  "neko-love": NekoLove,
};
