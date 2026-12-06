import type {
  StickerCssVars,
  StickerPaletteTokens,
  StickerTrigger,
} from "./types";

export function normalizeStickerSize(size: number | string = 120): string {
  return typeof size === "number" ? `${size}px` : size;
}

export function normalizeStickerSpeed(speed = 1): number {
  if (!Number.isFinite(speed) || speed <= 0) return 1;
  return Math.min(Math.max(speed, 0.1), 5);
}

export function resolveStickerIterations(
  trigger: StickerTrigger,
  loop?: boolean
): "infinite" | "1" {
  if (typeof loop === "boolean") {
    return loop ? "infinite" : "1";
  }
  return trigger === "loop" || trigger === "hover" ? "infinite" : "1";
}

export function computeStickerCssVars(options: {
  speed?: number;
  loop?: boolean;
  trigger: StickerTrigger;
  palette?: StickerPaletteTokens;
}): StickerCssVars {
  const safeSpeed = normalizeStickerSpeed(options.speed);
  const iterations = resolveStickerIterations(options.trigger, options.loop);
  const vars: StickerCssVars = {
    "--stix-speed": String(safeSpeed),
    "--stix-iterations": iterations,
  };

  if (options.palette?.primary) vars["--stix-primary"] = options.palette.primary;
  if (options.palette?.secondary) vars["--stix-secondary"] = options.palette.secondary;
  if (options.palette?.accent) vars["--stix-accent"] = options.palette.accent;
  if (options.palette?.ink) vars["--stix-ink"] = options.palette.ink;
  if (options.palette?.fx) vars["--stix-fx"] = options.palette.fx;

  return vars;
}

export function applyStickerCssVars(
  element: HTMLElement | SVGElement,
  vars: StickerCssVars
): void {
  for (const [key, value] of Object.entries(vars)) {
    if (value !== undefined) {
      element.style.setProperty(key, value);
    } else {
      element.style.removeProperty(key);
    }
  }
}

export function computeStickerA11y(options: {
  label?: string;
  decorative?: boolean;
}): { role?: "img"; "aria-label"?: string; "aria-hidden"?: true } {
  const isMeaningful = Boolean(options.label) && options.decorative !== true;
  if (isMeaningful) {
    return {
      role: "img",
      "aria-label": options.label,
    };
  }
  return {
    "aria-hidden": true,
  };
}
