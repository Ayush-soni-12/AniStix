export type StickerWorld = "anime" | "superhero" | "gaming" | "fantasy-scifi";

export type StickerFormat = "svg" | "hybrid" | "rive";

export type StickerTrigger = "loop" | "mount" | "hover" | "click" | "inView";

export type ReducedMotionMode = "auto" | "always" | "never";

export type StickerPaletteToken =
  | "primary"
  | "secondary"
  | "accent"
  | "ink"
  | "fx";

export type StickerPaletteTokens = Partial<Record<StickerPaletteToken, string>>;

export interface StickerPalettePreset {
  id: string;
  name: string;
  tokens: StickerPaletteTokens;
}

export interface StickerAuthor {
  name: string;
  github?: string;
}

export interface StickerMeta {
  id: string;
  name: string;
  componentName: string;
  description: string;
  pack: string;
  mascot: string;
  world: StickerWorld;
  format?: StickerFormat;
  tags: string[];
  triggers: StickerTrigger[];
  defaultTrigger: StickerTrigger;
  defaultDurationMs: number;
  viewBox: string;
  paletteTokens: StickerPaletteToken[];
  palettePresets: StickerPalettePreset[];
  author: StickerAuthor;
  license: "MIT" | "CC-BY-4.0";
  version: string;
}

export interface StickerPackMeta {
  id: string;
  name: string;
  mascot: string;
  world: StickerWorld;
  tagline: string;
  stickerIds: string[];
}

export interface StickerOptions {
  /** Width and height of the sticker canvas (e.g., 120 or "8rem"). */
  size?: number | string;
  /** Playback speed multiplier (e.g., 0.5 = half speed, 2 = double speed). */
  speed?: number;
  /** Whether animation loops continuously when active. Defaults based on trigger. */
  loop?: boolean;
  /** When the sticker animation runs. */
  trigger?: StickerTrigger;
  /** Controls how prefers-reduced-motion is handled. */
  reducedMotion?: ReducedMotionMode;
  /** Optional semantic color overrides (--stix-primary, --stix-secondary, etc.). */
  palette?: StickerPaletteTokens;
  /** Accessible label when sticker conveys meaning. */
  label?: string;
  /** Marks the sticker decorative (aria-hidden) when true. */
  decorative?: boolean;
  /** Controlled playback override (useful in playgrounds/pause controls). */
  playing?: boolean;
  /** Increment or change to replay a non-looping trigger from frame 0. */
  replayKey?: number | string;
}

export type StickerCssVars = {
  "--stix-speed": string;
  "--stix-iterations": "infinite" | "1";
  "--stix-primary"?: string;
  "--stix-secondary"?: string;
  "--stix-accent"?: string;
  "--stix-ink"?: string;
  "--stix-fx"?: string;
};
