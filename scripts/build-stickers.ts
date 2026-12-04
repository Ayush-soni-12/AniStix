import fs from "node:fs";
import path from "node:path";
import { optimize, type Config as SvgoConfig } from "svgo";
import type { StickerMeta, StickerPackMeta } from "../packages/core/src/types";

const ROOT = process.cwd();
const STICKERS_DIR = path.join(ROOT, "stickers");
const REACT_STICKERS_DIR = path.join(ROOT, "packages/react/src/stickers");
const REACT_INDEX_PATH = path.join(ROOT, "packages/react/src/index.ts");
const CORE_MANIFEST_PATH = path.join(ROOT, "packages/core/src/manifest.ts");
const PUBLIC_STICKERS_DIR = path.join(ROOT, "public/stickers");
const WEB_SOURCES_PATH = path.join(ROOT, "src/lib/sticker-sources.ts");

const SVG_ATTR_TO_JSX: Record<string, string> = {
  class: "className",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-miterlimit": "strokeMiterlimit",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-opacity": "strokeOpacity",
  "fill-opacity": "fillOpacity",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "clip-path": "clipPath",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  "font-family": "fontFamily",
  "font-size": "fontSize",
  "font-weight": "fontWeight",
  "text-anchor": "textAnchor",
  "dominant-baseline": "dominantBaseline",
  "xlink:href": "href",
  "vector-effect": "vectorEffect",
  "paint-order": "paintOrder",
  "shape-rendering": "shapeRendering",
};

function assertSafeSvg(rawSvg: string, filePath: string): void {
  const forbiddenPatterns: Array<[RegExp, string]> = [
    [/<script[\s>]/i, "<script> tag"],
    [/<foreignObject[\s>]/i, "<foreignObject> tag"],
    [/\son[a-z]+\s*=/i, "inline event handler (on*)"],
    [/javascript\s*:/i, "javascript: URI"],
    [/\b(?:xlink:)?href\s*=\s*["']https?:\/\//i, "external HTTP(S) href"],
  ];

  for (const [pattern, label] of forbiddenPatterns) {
    if (pattern.test(rawSvg)) {
      throw new Error(`Unsafe SVG in ${filePath}: found ${label}`);
    }
  }
}

function validateMeta(meta: unknown, filePath: string): asserts meta is StickerMeta {
  if (!meta || typeof meta !== "object") {
    throw new Error(`Invalid meta.json in ${filePath}: expected object`);
  }
  const m = meta as Partial<StickerMeta>;
  const required: Array<keyof StickerMeta> = [
    "id",
    "name",
    "componentName",
    "description",
    "pack",
    "mascot",
    "world",
    "tags",
    "triggers",
    "defaultTrigger",
    "defaultDurationMs",
    "viewBox",
    "paletteTokens",
    "palettePresets",
    "author",
    "license",
    "version",
  ];
  for (const key of required) {
    if (m[key] === undefined || m[key] === null) {
      throw new Error(`Missing required field "${key}" in ${filePath}`);
    }
  }
  if (!/^[a-z0-9-]+$/.test(m.id!)) {
    throw new Error(`Invalid sticker id "${m.id}" in ${filePath}`);
  }
  if (!/^[A-Z][A-Za-z0-9]+$/.test(m.componentName!)) {
    throw new Error(`Invalid componentName "${m.componentName}" in ${filePath}`);
  }
  if (!/^\d+\s+\d+\s+\d+(\.\d+)?\s+\d+(\.\d+)?$/.test(m.viewBox!)) {
    throw new Error(`Invalid viewBox "${m.viewBox}" in ${filePath}`);
  }
}

function prefixKeyframes(css: string, prefix: string): string {
  const names = new Set<string>();
  const kfRegex = /@keyframes\s+([A-Za-z0-9_-]+)/g;
  let match: RegExpExecArray | null;
  while ((match = kfRegex.exec(css)) !== null) {
    names.add(match[1]);
  }

  let out = css;
  for (const name of names) {
    if (name.startsWith(prefix)) continue;
    const scopedName = `${prefix}-${name}`;
    out = out.replace(
      new RegExp(`(@keyframes\\s+)${escapeRegExp(name)}\\b`, "g"),
      `$1${scopedName}`
    );
    out = out.replace(
      new RegExp(
        `(animation(?:-name)?\\s*:[^;{}]*?)\\b${escapeRegExp(name)}\\b`,
        "g"
      ),
      `$1${scopedName}`
    );
  }
  return out;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function splitTopLevelCss(css: string): {
  keyframesAndAt: string[];
  baseRules: string[];
  playRules: string[];
} {
  const keyframesAndAt: string[] = [];
  const baseRules: string[] = [];
  const playRules: string[] = [];

  let i = 0;
  const len = css.length;

  while (i < len) {
    while (i < len && /\s/.test(css[i])) i++;
    if (i >= len) break;

    // Skip CSS comments
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }

    const braceOpen = css.indexOf("{", i);
    if (braceOpen === -1) break;

    const header = css.slice(i, braceOpen).trim();
    let depth = 1;
    let j = braceOpen + 1;
    while (j < len && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const block = css.slice(i, j).trim();
    i = j;

    if (header.startsWith("@")) {
      keyframesAndAt.push(block);
    } else if (header.includes(".anistix-play")) {
      playRules.push(block);
    } else {
      baseRules.push(block);
    }
  }

  return { keyframesAndAt, baseRules, playRules };
}

function scopeRuleSelectors(ruleBlock: string, scopeSelector: string): string {
  const braceIdx = ruleBlock.indexOf("{");
  const selectorPart = ruleBlock.slice(0, braceIdx).trim();
  const bodyPart = ruleBlock.slice(braceIdx);

  const scopedSelectors = selectorPart
    .split(",")
    .map((sel) => sel.trim())
    .filter(Boolean)
    .map((sel) => {
      if (sel.includes(".anistix-play")) {
        return sel.replace(/\.anistix-play/g, scopeSelector);
      }
      return `${scopeSelector} ${sel}`;
    })
    .join(", ");

  return `${scopedSelectors} ${bodyPart}`;
}

function buildCssVariants(rawCss: string, stickerId: string): {
  standaloneCss: string;
  reactCss: string;
} {
  const prefix = `anistix-${stickerId}`;
  const prefixed = prefixKeyframes(rawCss, prefix);
  const { keyframesAndAt, baseRules, playRules } = splitTopLevelCss(prefixed);

  const rootClass = `.${prefix}`;

  // Standalone SVG CSS: plays automatically unless prefers-reduced-motion: reduce
  const standaloneBase = baseRules
    .map((r) => scopeRuleSelectors(r, rootClass))
    .join("\n");
  const standalonePlay = playRules
    .map((r) => scopeRuleSelectors(r, rootClass))
    .join("\n");
  const standaloneCss = [
    standaloneBase,
    standalonePlay
      ? `@media (prefers-reduced-motion: no-preference) {\n${standalonePlay}\n}`
      : "",
    ...keyframesAndAt,
  ]
    .filter(Boolean)
    .join("\n");

  // React CSS: gated by data-stix-state="playing" + data-stix-rm="auto"|"never"
  const reactBase = baseRules
    .map((r) => scopeRuleSelectors(r, rootClass))
    .join("\n");
  const reactAutoPlay = playRules
    .map((r) =>
      scopeRuleSelectors(
        r,
        `${rootClass}[data-stix-state="playing"][data-stix-rm="auto"]`
      )
    )
    .join("\n");
  const reactNeverPlay = playRules
    .map((r) =>
      scopeRuleSelectors(
        r,
        `${rootClass}[data-stix-state="playing"][data-stix-rm="never"]`
      )
    )
    .join("\n");

  const reactCss = [
    reactBase,
    reactAutoPlay
      ? `@media (prefers-reduced-motion: no-preference) {\n${reactAutoPlay}\n}`
      : "",
    reactNeverPlay,
    ...keyframesAndAt,
  ]
    .filter(Boolean)
    .join("\n");

  return { standaloneCss, reactCss };
}

function svgBodyToJsx(svgInner: string): string {
  // Replace inline style="..." with JSX style={{ ... }} if present
  let jsx = svgInner.replace(
    /\sstyle="([^"]*)"/g,
    (_full, styleStr: string) => {
      const entries = styleStr
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((decl) => {
          const colonIdx = decl.indexOf(":");
          if (colonIdx === -1) return null;
          const prop = decl.slice(0, colonIdx).trim();
          const val = decl.slice(colonIdx + 1).trim();
          const jsxProp = prop.startsWith("--")
            ? `"${prop}"`
            : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
          return `${jsxProp}: ${JSON.stringify(val)}`;
        })
        .filter(Boolean);
      return entries.length ? ` style={{ ${entries.join(", ")} }}` : "";
    }
  );

  for (const [htmlAttr, jsxAttr] of Object.entries(SVG_ATTR_TO_JSX)) {
    const attrRegex = new RegExp(`(\\s)${escapeRegExp(htmlAttr)}=`, "g");
    jsx = jsx.replace(attrRegex, `$1${jsxAttr}=`);
  }

  return jsx;
}

function optimizeSvg(rawSvg: string, stickerId: string): string {
  const config: SvgoConfig = {
    multipass: false,
    plugins: [
      {
        name: "preset-default",
        params: {
          overrides: {
            inlineStyles: false,
            minifyStyles: false,
            cleanupIds: false,
            collapseGroups: false,
            convertShapeToPath: false,
            removeHiddenElems: false,
            mergePaths: false,
          },
        },
      },
      {
        name: "prefixIds",
        params: {
          prefix: `anistix-${stickerId}`,
          delim: "-",
          prefixClassNames: false,
        },
      },
    ],
  };

  const result = optimize(rawSvg, config);
  return result.data;
}

function parseSvgParts(optimizedSvg: string): {
  innerWithoutStyle: string;
  rawCss: string;
} {
  let rawCss = "";
  const innerMatch = optimizedSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  if (!innerMatch) {
    throw new Error("Could not extract inner content from <svg>");
  }
  let inner = innerMatch[1];
  inner = inner.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_m, css: string) => {
    rawCss += `${css}\n`;
    return "";
  });

  return {
    innerWithoutStyle: inner.trim(),
    rawCss: rawCss.trim(),
  };
}

function generateReactComponent(
  meta: StickerMeta,
  reactCss: string,
  jsxMarkup: string
): string {
  const cssLiteral = JSON.stringify(reactCss);
  return `// Auto-generated by scripts/build-stickers.ts — do not edit manually.
import { StickerBase, type StickerProps } from "../StickerBase";

export function ${meta.componentName}(props: StickerProps) {
  return (
    <StickerBase
      stickerId=${JSON.stringify(meta.id)}
      viewBox=${JSON.stringify(meta.viewBox)}
      defaultDurationMs={${meta.defaultDurationMs}}
      defaultTrigger=${JSON.stringify(meta.defaultTrigger)}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: ${cssLiteral} }} />
      ${jsxMarkup}
    </StickerBase>
  );
}
`;
}

function main() {
  if (!fs.existsSync(STICKERS_DIR)) {
    throw new Error(`Stickers directory not found at ${STICKERS_DIR}`);
  }

  fs.mkdirSync(REACT_STICKERS_DIR, { recursive: true });
  fs.mkdirSync(PUBLIC_STICKERS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(WEB_SOURCES_PATH), { recursive: true });

  const packs: StickerPackMeta[] = [];
  const stickers: StickerMeta[] = [];
  const seenIds = new Set<string>();
  const seenComponents = new Set<string>();
  const svgSources: Record<string, string> = {};
  const tsxSources: Record<string, string> = {};

  const packDirs = fs
    .readdirSync(STICKERS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const packDirName of packDirs) {
    const packDir = path.join(STICKERS_DIR, packDirName);
    const packJsonPath = path.join(packDir, "pack.json");
    if (!fs.existsSync(packJsonPath)) {
      throw new Error(`Missing pack.json in ${packDir}`);
    }
    const packMeta = JSON.parse(
      fs.readFileSync(packJsonPath, "utf8")
    ) as Omit<StickerPackMeta, "stickerIds">;

    const stickerDirs = fs
      .readdirSync(packDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    const packStickerIds: string[] = [];

    for (const stickerDirName of stickerDirs) {
      const stickerDir = path.join(packDir, stickerDirName);
      const metaPath = path.join(stickerDir, "meta.json");
      const svgPath = path.join(stickerDir, "sticker.svg");

      if (!fs.existsSync(metaPath) || !fs.existsSync(svgPath)) {
        throw new Error(`Missing meta.json or sticker.svg in ${stickerDir}`);
      }

      const metaJson = JSON.parse(fs.readFileSync(metaPath, "utf8"));
      validateMeta(metaJson, metaPath);

      if (seenIds.has(metaJson.id)) {
        throw new Error(`Duplicate sticker id: ${metaJson.id}`);
      }
      if (seenComponents.has(metaJson.componentName)) {
        throw new Error(`Duplicate componentName: ${metaJson.componentName}`);
      }
      seenIds.add(metaJson.id);
      seenComponents.add(metaJson.componentName);

      const rawSvg = fs.readFileSync(svgPath, "utf8");
      assertSafeSvg(rawSvg, svgPath);

      const optimized = optimizeSvg(rawSvg, metaJson.id);
      const { innerWithoutStyle, rawCss } = parseSvgParts(optimized);
      const { standaloneCss, reactCss } = buildCssVariants(rawCss, metaJson.id);

      const standaloneSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${metaJson.viewBox}" class="anistix-sticker anistix-${metaJson.id}">\n<style>\n${standaloneCss}\n</style>\n${innerWithoutStyle}\n</svg>\n`;

      fs.writeFileSync(
        path.join(PUBLIC_STICKERS_DIR, `${metaJson.id}.svg`),
        standaloneSvg,
        "utf8"
      );

      const jsxMarkup = svgBodyToJsx(innerWithoutStyle);
      const componentCode = generateReactComponent(
        metaJson,
        reactCss,
        jsxMarkup
      );
      fs.writeFileSync(
        path.join(REACT_STICKERS_DIR, `${metaJson.componentName}.tsx`),
        componentCode,
        "utf8"
      );

      svgSources[metaJson.id] = standaloneSvg;
      tsxSources[metaJson.id] = `import { ${metaJson.componentName} } from "@anistix/react";\n\nexport function Example() {\n  return <${metaJson.componentName} size={140} trigger="${metaJson.defaultTrigger}" />;\n}`;

      stickers.push(metaJson);
      packStickerIds.push(metaJson.id);
    }

    packs.push({
      ...packMeta,
      stickerIds: packStickerIds,
    });
  }

  // Generate packages/react/src/index.ts
  const reactExports = stickers
    .map(
      (s) =>
        `export { ${s.componentName} } from "./stickers/${s.componentName}";`
    )
    .join("\n");

  const reactIndexContent = `// Auto-generated by scripts/build-stickers.ts — do not edit manually.
export {
  StickerBase,
  type StickerBaseProps,
  type StickerProps,
} from "./StickerBase";
export type {
  StickerTrigger,
  ReducedMotionMode,
  StickerPaletteTokens,
  StickerPaletteToken,
} from "@anistix/core";
${reactExports}
`;
  fs.writeFileSync(REACT_INDEX_PATH, reactIndexContent, "utf8");

  // Generate packages/core/src/manifest.ts
  const manifestContent = `// Auto-generated by scripts/build-stickers.ts — do not edit manually.
import type { StickerMeta, StickerPackMeta, StickerWorld } from "./types";

export const STICKER_PACKS: StickerPackMeta[] = ${JSON.stringify(packs, null, 2)};

export const STICKERS: StickerMeta[] = ${JSON.stringify(stickers, null, 2)};

export function getStickerById(id: string): StickerMeta | undefined {
  return STICKERS.find((s) => s.id === id);
}

export function getPackById(id: string): StickerPackMeta | undefined {
  return STICKER_PACKS.find((p) => p.id === id);
}

export function filterStickers(query: {
  search?: string;
  world?: StickerWorld | "all";
  pack?: string | "all";
  tag?: string | "all";
}): StickerMeta[] {
  const q = query.search?.trim().toLowerCase() ?? "";
  return STICKERS.filter((sticker) => {
    if (query.world && query.world !== "all" && sticker.world !== query.world) {
      return false;
    }
    if (query.pack && query.pack !== "all" && sticker.pack !== query.pack) {
      return false;
    }
    if (
      query.tag &&
      query.tag !== "all" &&
      !sticker.tags.includes(query.tag)
    ) {
      return false;
    }
    if (!q) return true;
    return (
      sticker.name.toLowerCase().includes(q) ||
      sticker.id.toLowerCase().includes(q) ||
      sticker.mascot.toLowerCase().includes(q) ||
      sticker.description.toLowerCase().includes(q) ||
      sticker.tags.some((t) => t.toLowerCase().includes(q))
    );
  });
}
`;
  fs.writeFileSync(CORE_MANIFEST_PATH, manifestContent, "utf8");

  // Generate src/lib/sticker-sources.ts for web playground copy/download
  const webSourcesContent = `// Auto-generated by scripts/build-stickers.ts — do not edit manually.
export const STICKER_SVG_SOURCES: Record<string, string> = ${JSON.stringify(svgSources, null, 2)};

export const STICKER_TSX_SNIPPETS: Record<string, string> = ${JSON.stringify(tsxSources, null, 2)};
`;
  fs.writeFileSync(WEB_SOURCES_PATH, webSourcesContent, "utf8");

  console.log(
    `Built ${stickers.length} sticker(s) across ${packs.length} pack(s).`
  );
}

main();
