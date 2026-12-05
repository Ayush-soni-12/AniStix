import type { StickerTrigger } from "@anistix/core";
import { slugifyStickerId, toComponentName } from "./studio-rig";

export type CustomMotionId =
  | "float"
  | "bounce"
  | "pulse"
  | "heartbeat"
  | "wiggle"
  | "swing"
  | "spin"
  | "shake"
  | "glitch"
  | "breathe";

export type CustomBackdropId = "none" | "squircle" | "circle";

export interface CustomMotionOption {
  id: CustomMotionId;
  label: string;
  hint: string;
  durationMs: number;
  timing: "ease-in-out" | "linear";
  origin?: string;
}

export const CUSTOM_MOTIONS: CustomMotionOption[] = [
  {
    id: "float",
    label: "Float Bob",
    hint: "Smooth vertical levitation",
    durationMs: 1600,
    timing: "ease-in-out",
  },
  {
    id: "bounce",
    label: "Joy Hop",
    hint: "Playful squash-and-hop",
    durationMs: 1300,
    timing: "ease-in-out",
  },
  {
    id: "pulse",
    label: "Glow Pulse",
    hint: "Soft scale + aura glow",
    durationMs: 1500,
    timing: "ease-in-out",
  },
  {
    id: "heartbeat",
    label: "Heartbeat",
    hint: "Double-beat pop pulse",
    durationMs: 1300,
    timing: "ease-in-out",
  },
  {
    id: "wiggle",
    label: "Playful Wiggle",
    hint: "Tilting wave rock",
    durationMs: 1200,
    timing: "ease-in-out",
  },
  {
    id: "swing",
    label: "Pendulum Swing",
    hint: "Hangs & swings from top",
    durationMs: 1800,
    timing: "ease-in-out",
    origin: "50% 10%",
  },
  {
    id: "spin",
    label: "Smooth Spin",
    hint: "Continuous 360° orbit",
    durationMs: 2400,
    timing: "linear",
  },
  {
    id: "shake",
    label: "Alert Shake",
    hint: "Error / attention jiggle",
    durationMs: 850,
    timing: "ease-in-out",
  },
  {
    id: "glitch",
    label: "Glitch Flicker",
    hint: "Cyber jitter + blink",
    durationMs: 900,
    timing: "ease-in-out",
  },
  {
    id: "breathe",
    label: "Cozy Breathe",
    hint: "Subtle idle stretch",
    durationMs: 2200,
    timing: "ease-in-out",
  },
];

export interface DetectedLayer {
  id: string;
  label: string;
}

export interface ParsedSvgAsset {
  valid: boolean;
  error?: string;
  warnings: string[];
  viewBox: string;
  innerMarkup: string;
  layers: DetectedLayer[];
  colors: string[];
}

export interface CustomSvgConfig {
  name: string;
  motion: CustomMotionId;
  durationMs: number;
  trigger: StickerTrigger;
  targetLayer: string; // "all" | "stagger" | layer id
  paddingScale: number; // 0.65 to 1.15
  rotateDeg: number; // -180 to 180
  flipX: boolean;
  flipY: boolean;
  opacity: number; // 0.2 to 1
  backdrop: CustomBackdropId;
  backdropColor: string;
  monochromeEnabled: boolean;
  monochromeColor: string;
  colorOverrides: Record<string, string>;
  glowEnabled: boolean;
  glowColor: string;
  asset: ParsedSvgAsset;
}

export interface SampleSvgEntry {
  id: string;
  name: string;
  svg: string;
}

export const SAMPLE_CUSTOM_SVGS: SampleSvgEntry[] = [
  {
    id: "rocket-badge",
    name: "Rocket Launch",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <g id="exhaust">
    <path d="M104 166 C98 186, 110 206, 120 214 C130 206, 142 186, 136 166 Z" fill="#FB923C" stroke="#161824" stroke-width="4" stroke-linejoin="round" />
    <path d="M112 168 C110 182, 116 194, 120 200 C124 194, 130 182, 128 168 Z" fill="#FACC15" />
  </g>
  <g id="fins">
    <path d="M88 134 L62 164 L88 166 Z" fill="#FF3D6E" stroke="#161824" stroke-width="4" stroke-linejoin="round" />
    <path d="M152 134 L178 164 L152 166 Z" fill="#FF3D6E" stroke="#161824" stroke-width="4" stroke-linejoin="round" />
  </g>
  <g id="hull">
    <path d="M120 28 C148 56, 156 106, 148 166 L92 166 C84 106, 92 56, 120 28 Z" fill="#F8FAFC" stroke="#161824" stroke-width="4" stroke-linejoin="round" />
    <path d="M104 50 C114 40, 126 40, 136 50 L141 64 L99 64 Z" fill="#FF3D6E" stroke="#161824" stroke-width="3.5" stroke-linejoin="round" />
    <circle cx="120" cy="102" r="20" fill="#38BDF8" stroke="#161824" stroke-width="4" />
    <circle cx="114" cy="96" r="6" fill="#FFFFFF" opacity="0.75" />
  </g>
</svg>`,
  },
  {
    id: "star-core",
    name: "Star Emblem",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <g id="orbit-ring">
    <circle cx="120" cy="120" r="82" fill="none" stroke="#38BDF8" stroke-width="6" stroke-dasharray="16 10" stroke-linecap="round" />
  </g>
  <g id="star-body">
    <polygon points="120,44 140,94 194,98 152,132 166,184 120,154 74,184 88,132 46,98 100,94" fill="#FACC15" stroke="#161824" stroke-width="4.5" stroke-linejoin="round" />
    <circle cx="105" cy="116" r="5" fill="#161824" />
    <circle cx="135" cy="116" r="5" fill="#161824" />
    <path d="M112 130 Q120 137 128 130" fill="none" stroke="#161824" stroke-width="3.5" stroke-linecap="round" />
  </g>
</svg>`,
  },
  {
    id: "terminal-ghost",
    name: "Dev Ghost",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
  <g id="aura-dots">
    <circle cx="48" cy="74" r="7" fill="#A855F7" stroke="#161824" stroke-width="3" />
    <circle cx="192" cy="86" r="6" fill="#22D3EE" stroke="#161824" stroke-width="3" />
  </g>
  <g id="ghost-shell">
    <path d="M62 114 C62 66, 178 66, 178 114 L178 188 L158 172 L138 190 L120 172 L102 190 L82 172 L62 188 Z" fill="#1E293B" stroke="#161824" stroke-width="4.5" stroke-linejoin="round" />
    <path d="M96 108 L86 116 L96 124 M112 126 L118 106 M128 108 L138 116 L128 124" fill="none" stroke="#22D3EE" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
    <ellipse cx="82" cy="136" rx="7" ry="4" fill="#FF6B9A" opacity="0.7" />
    <ellipse cx="158" cy="136" rx="7" ry="4" fill="#FF6B9A" opacity="0.7" />
  </g>
</svg>`,
  },
];

const FORBIDDEN_TAGS = new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "link",
  "meta",
  "base",
  "audio",
  "video",
]);

const GRAPHIC_TAGS = new Set([
  "g",
  "path",
  "circle",
  "rect",
  "polygon",
  "polyline",
  "ellipse",
  "line",
  "text",
]);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeHexColor(raw: string): string | null {
  const trimmed = raw.trim();
  const shortHex = trimmed.match(/^#([0-9a-fA-F]{3})$/);
  if (shortHex) {
    const [r, g, b] = shortHex[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  const fullHex = trimmed.match(/^#([0-9a-fA-F]{6})$/);
  if (fullHex) {
    return `#${fullHex[1].toUpperCase()}`;
  }
  const rgbMatch = trimmed.match(
    /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i
  );
  if (rgbMatch) {
    const clampHex = (n: string) =>
      Math.max(0, Math.min(255, Number.parseInt(n, 10)))
        .toString(16)
        .padStart(2, "0")
        .toUpperCase();
    return `#${clampHex(rgbMatch[1])}${clampHex(rgbMatch[2])}${clampHex(rgbMatch[3])}`;
  }
  return null;
}

function extractColorsFromMarkup(markup: string): string[] {
  const found: string[] = [];
  const seen = new Set<string>();

  const addColor = (val: string) => {
    const hex = normalizeHexColor(val);
    if (hex && !seen.has(hex)) {
      seen.add(hex);
      found.push(hex);
    }
  };

  for (const match of markup.matchAll(/#[0-9a-fA-F]{3,6}\b/g)) {
    addColor(match[0]);
  }
  for (const match of markup.matchAll(
    /rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)/gi
  )) {
    addColor(match[0]);
  }

  return found.slice(0, 12);
}

function normalizeViewBox(
  rawViewBox: string | null,
  rawWidth: string | null,
  rawHeight: string | null
): string {
  if (
    rawViewBox &&
    /^-?\d+(\.\d+)?\s+-?\d+(\.\d+)?\s+\d+(\.\d+)?\s+\d+(\.\d+)?$/.test(
      rawViewBox.trim()
    )
  ) {
    return rawViewBox.trim().replace(/\s+/g, " ");
  }
  const w = rawWidth ? Number.parseFloat(rawWidth) : NaN;
  const h = rawHeight ? Number.parseFloat(rawHeight) : NaN;
  if (Number.isFinite(w) && w > 0 && Number.isFinite(h) && h > 0) {
    return `0 0 ${w} ${h}`;
  }
  return "0 0 240 240";
}

function sanitizeStyleText(css: string, warnings: string[]): string {
  let out = css;
  if (
    /@import|javascript:|expression\s*\(|url\s*\(\s*["']?\s*(?:https?:|\/\/|javascript:)/i.test(
      out
    )
  ) {
    warnings.push("Removed unsafe CSS rules (@import / external URL)");
    out = out
      .replace(/@import[^;]+;?/gi, "")
      .replace(/expression\s*\([^)]*\)/gi, "none")
      .replace(
        /url\s*\(\s*["']?\s*(?:https?:|\/\/|javascript:)[^)]*\)/gi,
        "none"
      );
  }
  return out;
}

function hasUnsafeUri(val: string): boolean {
  const compact = val.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  return (
    compact.startsWith("javascript:") ||
    compact.startsWith("vbscript:") ||
    compact.startsWith("data:text/html") ||
    compact.startsWith("http:") ||
    compact.startsWith("https:") ||
    compact.startsWith("//")
  );
}

export function getInitialSampleAsset(sample: SampleSvgEntry): ParsedSvgAsset {
  const match = sample.svg.match(
    /<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*?)<\/svg>/i
  );
  const innerMarkup = match ? match[2].trim() : "";
  const viewBox = match ? match[1] : "0 0 240 240";
  const layers = [...innerMarkup.matchAll(/\bid="([A-Za-z_][A-Za-z0-9_:-]*)"/g)].map(
    (m) => ({ id: m[1], label: `#${m[1]}` })
  );
  return {
    valid: true,
    warnings: [],
    viewBox,
    innerMarkup,
    layers,
    colors: extractColorsFromMarkup(innerMarkup),
  };
}

/**
 * Browser-safe DOM sanitizer for user-pasted or uploaded SVGs.
 * Extracts explicit #id layers or auto-assigns layer IDs to direct shapes.
 */
export function sanitizeAndParseSvg(rawSvg: string): ParsedSvgAsset {
  const trimmed = rawSvg.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: "Paste an <svg>...</svg> snippet or upload an .svg file.",
      warnings: [],
      viewBox: "0 0 240 240",
      innerMarkup: "",
      layers: [],
      colors: [],
    };
  }

  const warnings: string[] = [];

  if (typeof DOMParser === "undefined") {
    const match = trimmed.match(/<svg([^>]*)>([\s\S]*?)<\/svg>/i);
    if (!match) {
      return {
        valid: false,
        error: "Could not find a root <svg> element.",
        warnings: [],
        viewBox: "0 0 240 240",
        innerMarkup: "",
        layers: [],
        colors: [],
      };
    }
    const viewBox = normalizeViewBox(
      match[1].match(/viewBox\s*=\s*["']([^"']+)["']/i)?.[1] ?? null,
      null,
      null
    );
    const layers = [
      ...match[2].matchAll(/id\s*=\s*["']([A-Za-z_][A-Za-z0-9_:-]*)["']/g),
    ]
      .map((m) => ({ id: m[1], label: `#${m[1]}` }))
      .slice(0, 16);
    return {
      valid: true,
      warnings: [],
      viewBox,
      innerMarkup: match[2].trim(),
      layers,
      colors: extractColorsFromMarkup(match[2]),
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(trimmed, "image/svg+xml");
  const parseError = doc.querySelector("parsererror");
  const root = doc.documentElement;

  if (parseError || !root || root.tagName.toLowerCase() !== "svg") {
    return {
      valid: false,
      error: "Invalid SVG XML. Make sure your snippet has a valid <svg> root.",
      warnings: [],
      viewBox: "0 0 240 240",
      innerMarkup: "",
      layers: [],
      colors: [],
    };
  }

  const layers: DetectedLayer[] = [];
  const seenIds = new Set<string>();
  let autoLayerCount = 0;

  function scrubElement(el: Element, depth: number) {
    const children = Array.from(el.children);
    for (const child of children) {
      const tag = child.tagName.toLowerCase();
      if (FORBIDDEN_TAGS.has(tag)) {
        warnings.push(`Removed unsafe <${tag}> element`);
        child.remove();
        continue;
      }
      if (tag === "style" && child.textContent) {
        child.textContent = sanitizeStyleText(child.textContent, warnings);
      }

      for (const attr of Array.from(child.attributes)) {
        const name = attr.name.toLowerCase();
        if (name.startsWith("on") || name === "srcdoc") {
          warnings.push(`Stripped ${attr.name} event handler`);
          child.removeAttribute(attr.name);
          continue;
        }
        if (
          (name === "href" || name === "xlink:href" || name === "src") &&
          hasUnsafeUri(attr.value)
        ) {
          warnings.push(`Blocked external/script URI on ${attr.name}`);
          child.removeAttribute(attr.name);
          continue;
        }
        if (name === "style") {
          child.setAttribute(
            "style",
            sanitizeStyleText(attr.value, warnings)
          );
        }
        if (
          (name === "fill" || name === "stroke" || name === "stop-color") &&
          attr.value
        ) {
          const normalized = normalizeHexColor(attr.value);
          if (normalized) {
            child.setAttribute(attr.name, normalized);
          }
        }
      }

      const elId = child.getAttribute("id");
      if (
        elId &&
        /^[A-Za-z_][A-Za-z0-9_:-]*$/.test(elId) &&
        !seenIds.has(elId)
      ) {
        seenIds.add(elId);
        layers.push({ id: elId, label: `#${elId}` });
      } else if (
        depth === 1 &&
        GRAPHIC_TAGS.has(tag) &&
        autoLayerCount < 12
      ) {
        autoLayerCount += 1;
        const autoId = `stix-layer-${autoLayerCount}`;
        if (!seenIds.has(autoId)) {
          child.setAttribute("id", autoId);
          seenIds.add(autoId);
          layers.push({ id: autoId, label: `${tag} ${autoLayerCount}` });
        }
      }

      scrubElement(child, depth + 1);
    }
  }

  scrubElement(root, 1);

  const viewBox = normalizeViewBox(
    root.getAttribute("viewBox"),
    root.getAttribute("width"),
    root.getAttribute("height")
  );

  const serializer = new XMLSerializer();
  const innerMarkup = Array.from(root.childNodes)
    .map((node) => serializer.serializeToString(node))
    .join("")
    .replace(/\sxmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, "")
    .trim();

  if (!innerMarkup) {
    return {
      valid: false,
      error: "SVG contains no visible elements after sanitization.",
      warnings,
      viewBox,
      innerMarkup: "",
      layers: [],
      colors: [],
    };
  }

  return {
    valid: true,
    warnings: Array.from(new Set(warnings)),
    viewBox,
    innerMarkup,
    layers: layers.slice(0, 16),
    colors: extractColorsFromMarkup(innerMarkup),
  };
}

function getViewBoxBounds(viewBox: string): {
  minX: number;
  minY: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
} {
  const parts = viewBox.split(" ").map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) {
    return { minX: 0, minY: 0, width: 240, height: 240, cx: 120, cy: 120 };
  }
  const [minX, minY, width, height] = parts;
  return {
    minX,
    minY,
    width,
    height,
    cx: minX + width / 2,
    cy: minY + height / 2,
  };
}

function applyColorEdits(
  markup: string,
  config: CustomSvgConfig
): string {
  if (config.monochromeEnabled) {
    const tint = config.monochromeColor;
    // Tint explicit fill/stroke values cleanly while preserving "none"
    return markup
      .replace(/\bfill="(?!none\b)[^"]+"/gi, `fill="${tint}"`)
      .replace(/\bstroke="(?!none\b)[^"]+"/gi, `stroke="${tint}"`)
      .replace(
        /\bstop-color="(?!none\b)[^"]+"/gi,
        `stop-color="${tint}"`
      );
  }

  let out = markup;
  for (const [origHex, nextHex] of Object.entries(config.colorOverrides)) {
    if (!nextHex || origHex.toUpperCase() === nextHex.toUpperCase()) continue;
    out = out.replace(
      new RegExp(escapeRegExp(origHex), "gi"),
      nextHex.toUpperCase()
    );
  }
  return out;
}

function getMotionKeyframes(
  motion: CustomMotionId,
  kfName: string,
  glowColor: string,
  glowEnabled: boolean
): string {
  const glow = glowEnabled
    ? `filter:drop-shadow(0 0 8px ${glowColor});`
    : "";
  const glowHalf = glowEnabled
    ? `filter:drop-shadow(0 0 15px ${glowColor});`
    : "";

  switch (motion) {
    case "float":
      return `@keyframes ${kfName}{0%,100%{transform:translateY(0px);${glow}}50%{transform:translateY(-6px);${glowHalf}}}`;
    case "bounce":
      return `@keyframes ${kfName}{0%,100%{transform:translateY(0px) scale(1);${glow}}45%{transform:translateY(-10px) scale(1.03);${glowHalf}}}`;
    case "pulse":
      return `@keyframes ${kfName}{0%,100%{transform:scale(1);${glow}}50%{transform:scale(1.07);${glowHalf}}}`;
    case "heartbeat":
      return `@keyframes ${kfName}{0%,100%{transform:scale(1);${glow}}18%{transform:scale(1.1);${glowHalf}}32%{transform:scale(0.98);${glow}}48%{transform:scale(1.08);${glowHalf}}70%{transform:scale(1);${glow}}}`;
    case "wiggle":
      return `@keyframes ${kfName}{0%,100%{transform:rotate(-5deg);${glow}}50%{transform:rotate(5deg);${glowHalf}}}`;
    case "swing":
      return `@keyframes ${kfName}{0%,100%{transform:rotate(-8deg);${glow}}50%{transform:rotate(8deg);${glowHalf}}}`;
    case "spin":
      return `@keyframes ${kfName}{0%{transform:rotate(0deg);${glow}}100%{transform:rotate(360deg);${glow}}}`;
    case "shake":
      return `@keyframes ${kfName}{0%,100%{transform:translate(0px,0px)}20%{transform:translate(-4px,-1px)}45%{transform:translate(4px,1px)}70%{transform:translate(-3px,1px)}}`;
    case "glitch":
      return `@keyframes ${kfName}{0%,100%{transform:translate(0px,0px);opacity:1}20%{transform:translate(-3px,1px);opacity:0.8}40%{transform:translate(3px,-1px);opacity:1}60%{transform:translate(-2px,0px);opacity:0.65}80%{transform:translate(2px,1px);opacity:1}}`;
    case "breathe":
      return `@keyframes ${kfName}{0%,100%{transform:scaleY(1);${glow}}50%{transform:scaleY(1.04);${glowHalf}}}`;
  }
}

function renderBackdrop(
  backdrop: CustomBackdropId,
  backdropColor: string,
  bounds: ReturnType<typeof getViewBoxBounds>
): string {
  if (backdrop === "none") return "";
  const pad = Math.min(bounds.width, bounds.height) * 0.04;
  const strokeW = Math.max(2, Math.min(bounds.width, bounds.height) * 0.018);

  if (backdrop === "circle") {
    const r = Math.min(bounds.width, bounds.height) / 2 - pad;
    return `<circle cx="${bounds.cx}" cy="${bounds.cy}" r="${r.toFixed(1)}" fill="${backdropColor}" stroke="#161824" stroke-width="${strokeW.toFixed(1)}" />`;
  }

  const x = bounds.minX + pad;
  const y = bounds.minY + pad;
  const w = bounds.width - pad * 2;
  const h = bounds.height - pad * 2;
  const rx = Math.min(w, h) * 0.22;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx.toFixed(1)}" fill="${backdropColor}" stroke="#161824" stroke-width="${strokeW.toFixed(1)}" />`;
}

export function buildCustomSvgOutput(
  config: CustomSvgConfig,
  forReact: boolean
): { css: string; bodyMarkup: string } {
  const id = slugifyStickerId(config.name);
  const rootClass = `.anistix-${id}`;
  const motionMeta =
    CUSTOM_MOTIONS.find((m) => m.id === config.motion) ?? CUSTOM_MOTIONS[0];
  const kfName = `anistix-${id}-${config.motion}`;

  const isStagger = config.targetLayer === "stagger";
  const targetSelector = isStagger
    ? ".custom-rig > *"
    : config.targetLayer === "all"
      ? ".custom-rig"
      : `[id="${config.targetLayer}"]`;

  const origin = motionMeta.origin ?? "center";
  const animDecl = `${kfName} calc(${config.durationMs}ms / var(--stix-speed, 1)) ${motionMeta.timing} var(--stix-iterations, infinite)`;

  const staggerRules = isStagger
    ? `
      ${rootClass} .custom-rig > *:nth-child(2) { animation-delay: calc(-180ms / var(--stix-speed, 1)); }
      ${rootClass} .custom-rig > *:nth-child(3) { animation-delay: calc(-360ms / var(--stix-speed, 1)); }
      ${rootClass} .custom-rig > *:nth-child(4) { animation-delay: calc(-540ms / var(--stix-speed, 1)); }
    `
    : "";

  const playCss = forReact
    ? `
      @media (prefers-reduced-motion: no-preference) {
        ${rootClass}[data-stix-state="playing"][data-stix-rm="auto"] ${targetSelector} { animation: ${animDecl}; }
        ${staggerRules}
      }
      ${rootClass}[data-stix-state="playing"][data-stix-rm="never"] ${targetSelector} { animation: ${animDecl}; }
      ${staggerRules}
    `
    : `
      @media (prefers-reduced-motion: no-preference) {
        ${rootClass} ${targetSelector} { animation: ${animDecl}; }
        ${staggerRules}
      }
    `;

  const css = `
    ${rootClass} ${targetSelector} { transform-box: fill-box; transform-origin: ${origin}; }
    ${playCss}
    ${getMotionKeyframes(config.motion, kfName, config.glowColor, config.glowEnabled)}
  `.trim();

  const bounds = getViewBoxBounds(config.asset.viewBox);
  const sx = Number((config.paddingScale * (config.flipX ? -1 : 1)).toFixed(2));
  const sy = Number((config.paddingScale * (config.flipY ? -1 : 1)).toFixed(2));
  const rot = Math.round(config.rotateDeg);

  const transformParts = [
    sx !== 1 || sy !== 1 || rot !== 0
      ? `translate(${bounds.cx} ${bounds.cy}) rotate(${rot}) scale(${sx} ${sy}) translate(${-bounds.cx} ${-bounds.cy})`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  const recoloredMarkup = applyColorEdits(config.asset.innerMarkup, config);
  const backdropMarkup = renderBackdrop(
    config.backdrop,
    config.backdropColor,
    bounds
  );
  const opacityAttr =
    config.opacity < 0.99 ? ` opacity="${config.opacity.toFixed(2)}"` : "";
  const transformAttr = transformParts ? ` transform="${transformParts}"` : "";
  const monoFillAttr = config.monochromeEnabled
    ? ` fill="${config.monochromeColor}"`
    : "";

  const bodyMarkup = `${backdropMarkup}<g${transformAttr}${opacityAttr}><g class="custom-rig"${monoFillAttr}>${recoloredMarkup}</g></g>`;
  return { css, bodyMarkup };
}

export function buildCustomStandaloneSvg(config: CustomSvgConfig): string {
  const id = slugifyStickerId(config.name);
  const { css, bodyMarkup } = buildCustomSvgOutput(config, false);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${config.asset.viewBox}" class="anistix-sticker anistix-${id}">
  <style>
${css}
  </style>
  ${bodyMarkup}
</svg>
`;
}

export function buildCustomTsxSnippet(config: CustomSvgConfig): string {
  const id = slugifyStickerId(config.name);
  const componentName = toComponentName(config.name);
  const { css, bodyMarkup } = buildCustomSvgOutput(config, true);

  return `import { StickerBase, type StickerProps } from "@anistix/react";

const STICKER_CSS = ${JSON.stringify(css)};
const STICKER_BODY = ${JSON.stringify(bodyMarkup)};

export function ${componentName}({
  trigger = "${config.trigger}",
  ...props
}: StickerProps) {
  return (
    <StickerBase
      stickerId="${id}"
      viewBox="${config.asset.viewBox}"
      defaultDurationMs={${config.durationMs}}
      defaultTrigger="${config.trigger}"
      trigger={trigger}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: STICKER_CSS }} />
      <g dangerouslySetInnerHTML={{ __html: STICKER_BODY }} />
    </StickerBase>
  );
}
`;
}
