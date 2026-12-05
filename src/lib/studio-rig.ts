import type {
  StickerPaletteTokens,
  StickerTrigger,
  StickerWorld,
} from "@anistix/core";

export type StudioMascotId = "kira" | "bit-01" | "kuro" | "neko-dev" | "ignis";

export type StudioExpressionId =
  | "happy"
  | "wink"
  | "focused"
  | "panic"
  | "sparkle"
  | "sleepy";

export type StudioPropId =
  | "none"
  | "laptop"
  | "flask"
  | "flame"
  | "shield"
  | "question"
  | "hearts";

export type StudioMotionId =
  | "float"
  | "bounce"
  | "shake"
  | "tilt"
  | "pulse"
  | "breathe";

export interface StudioPalette {
  primary: string;
  secondary: string;
  accent: string;
  ink: string;
  fx: string;
}

export interface StudioConfig {
  name: string;
  mascot: StudioMascotId;
  expression: StudioExpressionId;
  prop: StudioPropId;
  motion: StudioMotionId;
  palette: StudioPalette;
  trigger: StickerTrigger;
  durationMs: number;
}

export interface StudioMascotOption {
  id: StudioMascotId;
  label: string;
  role: string;
  world: StickerWorld;
  defaultPalette: StudioPalette;
  presets: Array<{ id: string; name: string; palette: StudioPalette }>;
}

export const STUDIO_MASCOTS: StudioMascotOption[] = [
  {
    id: "kira",
    label: "Kira",
    role: "Anime UI Heroine",
    world: "anime",
    defaultPalette: {
      primary: "#FF3D6E",
      secondary: "#00C2FF",
      accent: "#FFD60A",
      ink: "#161824",
      fx: "#FFD60A",
    },
    presets: [
      {
        id: "coral-pop",
        name: "Coral Pop",
        palette: {
          primary: "#FF3D6E",
          secondary: "#00C2FF",
          accent: "#FFD60A",
          ink: "#161824",
          fx: "#FFD60A",
        },
      },
      {
        id: "lavender",
        name: "Lavender Pop",
        palette: {
          primary: "#A855F7",
          secondary: "#38BDF8",
          accent: "#FDE047",
          ink: "#1E1B4B",
          fx: "#F472B6",
        },
      },
    ],
  },
  {
    id: "bit-01",
    label: "BIT-01",
    role: "Cyber Holo-Bot",
    world: "fantasy-scifi",
    defaultPalette: {
      primary: "#38BDF8",
      secondary: "#6366F1",
      accent: "#FACC15",
      ink: "#161824",
      fx: "#22D3EE",
    },
    presets: [
      {
        id: "cyber-cyan",
        name: "Cyber Cyan",
        palette: {
          primary: "#38BDF8",
          secondary: "#6366F1",
          accent: "#FACC15",
          ink: "#161824",
          fx: "#22D3EE",
        },
      },
      {
        id: "matrix-mint",
        name: "Matrix Mint",
        palette: {
          primary: "#10B981",
          secondary: "#0284C7",
          accent: "#FDE047",
          ink: "#0F172A",
          fx: "#34D399",
        },
      },
    ],
  },
  {
    id: "kuro",
    label: "Kuro",
    role: "Blade Runner",
    world: "gaming",
    defaultPalette: {
      primary: "#E11D48",
      secondary: "#38BDF8",
      accent: "#FACC15",
      ink: "#161824",
      fx: "#38BDF8",
    },
    presets: [
      {
        id: "midnight-blade",
        name: "Midnight Blade",
        palette: {
          primary: "#E11D48",
          secondary: "#38BDF8",
          accent: "#FACC15",
          ink: "#161824",
          fx: "#38BDF8",
        },
      },
      {
        id: "neon-ronin",
        name: "Neon Ronin",
        palette: {
          primary: "#8B5CF6",
          secondary: "#22D3EE",
          accent: "#FDE047",
          ink: "#1E1B4B",
          fx: "#22D3EE",
        },
      },
    ],
  },
  {
    id: "neko-dev",
    label: "NekoDev",
    role: "Cat Developer",
    world: "anime",
    defaultPalette: {
      primary: "#FF6B9A",
      secondary: "#38BDF8",
      accent: "#FACC15",
      ink: "#161824",
      fx: "#22D3EE",
    },
    presets: [
      {
        id: "dev-neon",
        name: "Dev Neon",
        palette: {
          primary: "#FF6B9A",
          secondary: "#38BDF8",
          accent: "#FACC15",
          ink: "#161824",
          fx: "#22D3EE",
        },
      },
      {
        id: "dracula",
        name: "Dracula Neon",
        palette: {
          primary: "#FF79C6",
          secondary: "#BD93F9",
          accent: "#50FA7B",
          ink: "#191A21",
          fx: "#8BE9FD",
        },
      },
    ],
  },
  {
    id: "ignis",
    label: "Ignis",
    role: "Pyro Alchemist",
    world: "fantasy-scifi",
    defaultPalette: {
      primary: "#DC2626",
      secondary: "#A855F7",
      accent: "#FACC15",
      ink: "#161824",
      fx: "#FB923C",
    },
    presets: [
      {
        id: "pyro-crimson",
        name: "Pyro Crimson",
        palette: {
          primary: "#DC2626",
          secondary: "#A855F7",
          accent: "#FACC15",
          ink: "#161824",
          fx: "#FB923C",
        },
      },
      {
        id: "arcane-cobalt",
        name: "Arcane Cobalt",
        palette: {
          primary: "#2563EB",
          secondary: "#EC4899",
          accent: "#38BDF8",
          ink: "#0F172A",
          fx: "#22D3EE",
        },
      },
    ],
  },
];

export const STUDIO_EXPRESSIONS: Array<{
  id: StudioExpressionId;
  label: string;
  glyph: string;
}> = [
  { id: "happy", label: "Happy", glyph: "^ ^" },
  { id: "wink", label: "Wink", glyph: "^ o" },
  { id: "focused", label: "Focused", glyph: "> <" },
  { id: "panic", label: "Panic", glyph: ">_<" },
  { id: "sparkle", label: "Sparkle", glyph: "★ ★" },
  { id: "sleepy", label: "Sleepy", glyph: "U U" },
];

export const STUDIO_PROPS: Array<{ id: StudioPropId; label: string }> = [
  { id: "none", label: "Clean Pose" },
  { id: "laptop", label: "</> Laptop" },
  { id: "flask", label: "Potion Flask" },
  { id: "flame", label: "Fireball" },
  { id: "shield", label: "Lock Shield" },
  { id: "question", label: "Question ?" },
  { id: "hearts", label: "Hearts & Sparks" },
];

export const STUDIO_MOTIONS: Array<{
  id: StudioMotionId;
  label: string;
  durationMs: number;
}> = [
  { id: "float", label: "Float Bob", durationMs: 1600 },
  { id: "bounce", label: "Joy Hop", durationMs: 1300 },
  { id: "shake", label: "Panic Shake", durationMs: 900 },
  { id: "tilt", label: "Curious Tilt", durationMs: 1900 },
  { id: "pulse", label: "Prop Pulse", durationMs: 1500 },
  { id: "breathe", label: "Cozy Breathe", durationMs: 2400 },
];

export function slugifyStickerId(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "custom-sticker";
}

export function toComponentName(name: string): string {
  const words = name
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "CustomSticker";
  const pascal = words
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join("");
  return /^[A-Z]/.test(pascal) ? pascal : `Sticker${pascal}`;
}

export function getMascotOption(id: StudioMascotId): StudioMascotOption {
  return (
    STUDIO_MASCOTS.find((m) => m.id === id) ?? STUDIO_MASCOTS[0]
  );
}

function renderBotVisorFace(expression: StudioExpressionId): string {
  switch (expression) {
    case "happy":
      return `
        <path d="M92 91 Q100 81 108 91" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="4.2" stroke-linecap="round" />
        <path d="M124 91 Q132 81 140 91" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="4.2" stroke-linecap="round" />
        <path d="M107 100 Q116 108 125 100" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3" stroke-linecap="round" />
      `;
    case "wink":
      return `
        <circle cx="99" cy="87" r="6" fill="var(--stix-fx, #22D3EE)" />
        <path d="M124 89 Q132 80 140 89" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="4.2" stroke-linecap="round" />
        <path d="M107 100 Q116 108 125 100" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3" stroke-linecap="round" />
      `;
    case "focused":
      return `
        <path d="M92 82 L110 86 L108 92 L92 90 Z" fill="var(--stix-fx, #22D3EE)" />
        <path d="M140 82 L122 86 L124 92 L140 90 Z" fill="var(--stix-fx, #22D3EE)" />
        <path d="M108 100 L124 100" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3" stroke-linecap="round" />
      `;
    case "panic":
      return `
        <path d="M92 81 L106 88 L92 94" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M140 81 L126 88 L140 94" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M106 102 Q111 98 116 102 Q121 106 126 102" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3" stroke-linecap="round" />
      `;
    case "sparkle":
      return `
        <path d="M93 84 C93 79, 100 79, 100 84 C100 79, 107 79, 107 84 C107 90, 100 94, 100 94 C100 94, 93 90, 93 84 Z" fill="var(--stix-accent, #FACC15)" />
        <path d="M125 84 C125 79, 132 79, 132 84 C132 79, 139 79, 139 84 C139 90, 132 94, 132 94 C132 94, 125 90, 125 84 Z" fill="var(--stix-accent, #FACC15)" />
        <path d="M107 101 Q116 108 125 101" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="3" stroke-linecap="round" />
      `;
    case "sleepy":
      return `
        <path d="M92 86 Q100 94 108 86" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="3.8" stroke-linecap="round" />
        <path d="M124 86 Q132 94 140 86" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="3.8" stroke-linecap="round" />
        <circle cx="116" cy="100" r="3" fill="var(--stix-accent, #FACC15)" />
      `;
  }
}

function renderCharacterFace(
  mascot: StudioMascotId,
  expression: StudioExpressionId
): string {
  if (mascot === "bit-01") {
    return renderBotVisorFace(expression);
  }

  const cx = mascot === "kira" || mascot === "ignis" ? 120 : 118;
  const eyeY = mascot === "ignis" ? 102 : 106;
  const mouthY = mascot === "ignis" ? 124 : 125;
  const leftX = cx - 20;
  const rightX = cx + 20;

  const isCritter = mascot === "neko-dev" || mascot === "ignis";
  const nose = isCritter
    ? `<polygon points="${cx},${mouthY - 6} ${cx - 4.5},${mouthY - 11} ${cx + 4.5},${mouthY - 11}" fill="${mascot === "neko-dev" ? "var(--stix-primary, #FF6B9A)" : "#161824"}" />`
    : "";

  const eyeFill =
    mascot === "kuro"
      ? "var(--stix-secondary, #38BDF8)"
      : mascot === "ignis"
        ? "var(--stix-accent, #FACC15)"
        : "var(--stix-secondary, #00C2FF)";

  let eyes = "";
  let mouth = "";

  switch (expression) {
    case "happy":
      eyes = `
        <path d="M${leftX - 9} ${eyeY + 2} Q${leftX} ${eyeY - 8} ${leftX + 9} ${eyeY + 2}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="4" stroke-linecap="round" />
        <path d="M${rightX - 9} ${eyeY + 2} Q${rightX} ${eyeY - 8} ${rightX + 9} ${eyeY + 2}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="4" stroke-linecap="round" />
      `;
      mouth = `<path d="M${cx - 9} ${mouthY - 2} Q${cx} ${mouthY + 10} ${cx + 9} ${mouthY - 2} Z" fill="var(--stix-primary, #FF3D6E)" class="ink-thin" />`;
      break;
    case "wink":
      eyes = `
        <ellipse cx="${leftX}" cy="${eyeY}" rx="6.5" ry="7.5" fill="#161824" />
        <circle cx="${leftX - 2}" cy="${eyeY - 2.5}" r="2.3" fill="#FFFFFF" />
        <circle cx="${leftX + 2}" cy="${eyeY + 2}" r="1.5" fill="${eyeFill}" />
        <path d="M${rightX - 9} ${eyeY + 2} Q${rightX} ${eyeY - 8} ${rightX + 9} ${eyeY + 2}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="4" stroke-linecap="round" />
      `;
      mouth = `<path d="M${cx - 8} ${mouthY} Q${cx} ${mouthY + 9} ${cx + 9} ${mouthY - 1}" fill="none" class="ink-thin" />`;
      break;
    case "focused":
      eyes = `
        <path d="M${leftX - 10} ${eyeY - 6} L${leftX + 8} ${eyeY - 2} L${leftX + 6} ${eyeY + 5} L${leftX - 9} ${eyeY + 3} Z" fill="#FFFFFF" class="ink-thin" />
        <circle cx="${leftX}" cy="${eyeY}" r="3.6" fill="${eyeFill}" />
        <circle cx="${leftX}" cy="${eyeY}" r="1.8" fill="#161824" />
        <path d="M${rightX + 10} ${eyeY - 6} L${rightX - 8} ${eyeY - 2} L${rightX - 6} ${eyeY + 5} L${rightX + 9} ${eyeY + 3} Z" fill="#FFFFFF" class="ink-thin" />
        <circle cx="${rightX}" cy="${eyeY}" r="3.6" fill="${eyeFill}" />
        <circle cx="${rightX}" cy="${eyeY}" r="1.8" fill="#161824" />
        <path d="M${leftX - 12} ${eyeY - 12} L${leftX + 10} ${eyeY - 6} M${rightX + 12} ${eyeY - 12} L${rightX - 10} ${eyeY - 6}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="3.2" stroke-linecap="round" />
      `;
      mouth = `<path d="M${cx - 8} ${mouthY} Q${cx} ${mouthY + 4} ${cx + 9} ${mouthY - 2}" fill="none" class="ink-thin" />`;
      break;
    case "panic":
      eyes = `
        <path d="M${leftX - 10} ${eyeY - 5} L${leftX + 6} ${eyeY} L${leftX - 10} ${eyeY + 6}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M${rightX + 10} ${eyeY - 5} L${rightX - 6} ${eyeY} L${rightX + 10} ${eyeY + 6}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      `;
      mouth = `<path d="M${cx - 9} ${mouthY + 1} Q${cx} ${mouthY - 7} ${cx + 9} ${mouthY + 1} Q${cx} ${mouthY + 10} ${cx - 9} ${mouthY + 1} Z" fill="var(--stix-primary, #EF4444)" class="ink-thin" />`;
      break;
    case "sparkle":
      eyes = `
        <polygon points="${leftX},${eyeY - 9} ${leftX + 3},${eyeY - 3} ${leftX + 9},${eyeY - 2} ${leftX + 4},${eyeY + 2} ${leftX + 5},${eyeY + 8} ${leftX},${eyeY + 5} ${leftX - 5},${eyeY + 8} ${leftX - 4},${eyeY + 2} ${leftX - 9},${eyeY - 2} ${leftX - 3},${eyeY - 3}" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        <polygon points="${rightX},${eyeY - 9} ${rightX + 3},${eyeY - 3} ${rightX + 9},${eyeY - 2} ${rightX + 4},${eyeY + 2} ${rightX + 5},${eyeY + 8} ${rightX},${eyeY + 5} ${rightX - 5},${eyeY + 8} ${rightX - 4},${eyeY + 2} ${rightX - 9},${eyeY - 2} ${rightX - 3},${eyeY - 3}" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
      `;
      mouth = `<path d="M${cx - 8} ${mouthY - 2} Q${cx} ${mouthY + 9} ${cx + 8} ${mouthY - 2} Z" fill="var(--stix-primary, #FF3D6E)" class="ink-thin" />`;
      break;
    case "sleepy":
      eyes = `
        <path d="M${leftX - 9} ${eyeY} Q${leftX} ${eyeY + 8} ${leftX + 9} ${eyeY}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="3.8" stroke-linecap="round" />
        <path d="M${rightX - 9} ${eyeY} Q${rightX} ${eyeY + 8} ${rightX + 9} ${eyeY}" fill="none" stroke="var(--stix-ink, #161824)" stroke-width="3.8" stroke-linecap="round" />
      `;
      mouth = `<path d="M${cx - 6} ${mouthY + 1} Q${cx} ${mouthY + 5} ${cx + 6} ${mouthY + 1}" fill="none" class="ink-thin" />`;
      break;
  }

  return `
    <ellipse cx="${leftX - 10}" cy="${eyeY + 13}" rx="6.5" ry="3.6" fill="var(--stix-primary, #FF6B9A)" opacity="0.48" />
    <ellipse cx="${rightX + 10}" cy="${eyeY + 13}" rx="6.5" ry="3.6" fill="var(--stix-primary, #FF6B9A)" opacity="0.48" />
    ${eyes}
    ${nose}
    ${mouth}
  `;
}

function renderMascotBody(
  mascot: StudioMascotId,
  expression: StudioExpressionId
): string {
  const face = renderCharacterFace(mascot, expression);

  switch (mascot) {
    case "kira":
      return `
        <!-- Ahoge + Back hair -->
        <path d="M122 50 C128 32, 146 28, 152 40 C138 38, 132 45, 132 54" fill="var(--stix-ink, #161824)" stroke="var(--stix-ink, #161824)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M72 95 C66 130, 74 150, 88 156 L152 156 C166 150, 174 130, 168 95 C164 60, 145 50, 120 50 C95 50, 76 60, 72 95 Z" fill="#1E2235" class="ink" />
        <!-- Legs & Shoes -->
        <rect x="96" y="176" width="16" height="24" rx="7" fill="#23263A" class="ink" />
        <rect x="128" y="176" width="16" height="24" rx="7" fill="#23263A" class="ink" />
        <rect x="92" y="194" width="22" height="10" rx="5" fill="var(--stix-secondary, #00C2FF)" class="ink-thin" />
        <rect x="126" y="194" width="22" height="10" rx="5" fill="var(--stix-secondary, #00C2FF)" class="ink-thin" />
        <!-- Jacket Torso -->
        <path d="M88 134 C82 156, 84 176, 90 182 L150 182 C156 176, 158 156, 152 134 Z" fill="var(--stix-primary, #FF3D6E)" class="ink" />
        <path d="M108 138 L120 176 L132 138 Z" fill="#FFFFFF" class="ink-thin" />
        <rect x="108" y="156" width="24" height="14" rx="4" fill="var(--stix-secondary, #00C2FF)" class="ink-thin" />
        <!-- Arms -->
        <path d="M88 142 C72 148, 66 164, 76 174 L86 168" fill="var(--stix-primary, #FF3D6E)" class="ink" />
        <circle cx="77" cy="172" r="7.5" fill="#FFE0C8" class="ink-thin" />
        <path d="M152 142 C168 148, 174 164, 164 174 L154 168" fill="var(--stix-primary, #FF3D6E)" class="ink" />
        <circle cx="163" cy="172" r="7.5" fill="#FFE0C8" class="ink-thin" />
        <!-- Head -->
        <ellipse cx="78" cy="108" rx="7" ry="9" fill="#FFE0C8" class="ink-thin" />
        <ellipse cx="162" cy="108" rx="7" ry="9" fill="#FFE0C8" class="ink-thin" />
        <path d="M80 96 C80 65, 160 65, 160 96 C160 128, 142 144, 120 144 C98 144, 80 128, 80 96 Z" fill="#FFE0C8" class="ink" />
        ${face}
        <!-- Bangs & Hair Clip -->
        <path d="M77 94 C77 62, 102 52, 120 52 C138 52, 163 62, 163 94 C154 80, 144 76, 136 90 C130 74, 118 74, 112 90 C104 76, 94 78, 88 92 C83 84, 79 88, 77 94 Z" fill="#1E2235" class="ink" />
        <rect x="136" y="72" width="16" height="6" rx="3" transform="rotate(-14 144 75)" fill="var(--stix-accent, #FFD60A)" class="ink-thin" />
      `;
    case "bit-01":
      return `
        <!-- Hover nozzle -->
        <path d="M100 176 L132 176 L127 186 L105 186 Z" fill="#334155" class="ink" />
        <!-- Arms -->
        <path d="M74 140 C60 144, 58 158, 66 164 C73 166, 78 158, 76 148" fill="var(--stix-secondary, #6366F1)" class="ink" />
        <path d="M158 140 C172 144, 174 158, 166 164 C159 166, 154 158, 156 148" fill="var(--stix-secondary, #6366F1)" class="ink" />
        <!-- Mecha Body -->
        <rect x="78" y="128" width="76" height="50" rx="22" fill="#E2E8F0" class="ink" />
        <rect x="92" y="138" width="48" height="28" rx="12" fill="var(--stix-primary, #38BDF8)" class="ink-thin" />
        <circle cx="116" cy="152" r="7" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        <!-- Antenna -->
        <line x1="116" y1="54" x2="116" y2="36" class="ink" />
        <circle cx="116" cy="31" r="7.5" fill="var(--stix-accent, #FACC15)" class="ink" />
        <!-- Head + Visor -->
        <rect x="60" y="80" width="12" height="26" rx="6" fill="var(--stix-secondary, #6366F1)" class="ink" />
        <rect x="160" y="80" width="12" height="26" rx="6" fill="var(--stix-secondary, #6366F1)" class="ink" />
        <rect x="70" y="54" width="92" height="72" rx="30" fill="var(--stix-primary, #38BDF8)" class="ink" />
        <rect x="80" y="68" width="72" height="44" rx="18" fill="#1E293B" class="ink" />
        ${face}
      `;
    case "kuro":
      return `
        <!-- Katana behind back -->
        <path d="M68 176 L176 74 L182 82 L76 184 Z" fill="#334155" class="ink" />
        <circle cx="179" cy="78" r="5" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        <!-- Flowing scarf -->
        <path d="M88 140 C62 136, 40 124, 30 138 C46 148, 66 154, 90 150 Z" fill="var(--stix-primary, #E11D48)" class="ink" />
        <!-- Legs -->
        <path d="M98 184 L96 205 L108 205 L110 184 Z" fill="#1E2235" class="ink" />
        <path d="M126 184 L128 205 L140 205 L136 184 Z" fill="#1E2235" class="ink" />
        <path d="M94 201 L109 201 L109 207 L94 207 Z" fill="var(--stix-primary, #E11D48)" class="ink-thin" />
        <path d="M126 201 L141 201 L141 207 L126 207 Z" fill="var(--stix-primary, #E11D48)" class="ink-thin" />
        <!-- Torso -->
        <path d="M86 144 C82 164, 84 182, 90 186 L146 186 C152 182, 154 164, 150 144 Z" fill="#23263A" class="ink" />
        <rect x="86" y="172" width="64" height="10" rx="4" fill="var(--stix-primary, #E11D48)" class="ink-thin" />
        <rect x="112" y="171" width="12" height="12" rx="3" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        <!-- Arms -->
        <path d="M86 148 C70 154, 68 168, 78 176 L88 172" fill="#23263A" class="ink" />
        <circle cx="80" cy="175" r="7" fill="#FFE0C8" class="ink-thin" />
        <path d="M150 148 C166 154, 168 168, 158 176 L148 172" fill="#23263A" class="ink" />
        <circle cx="156" cy="175" r="7" fill="#FFE0C8" class="ink-thin" />
        <path d="M92 138 Q118 152 144 138 L140 148 Q118 160 96 148 Z" fill="var(--stix-primary, #E11D48)" class="ink" />
        <!-- Head -->
        <ellipse cx="77" cy="108" rx="6" ry="8" fill="#FFE0C8" class="ink-thin" />
        <ellipse cx="159" cy="108" rx="6" ry="8" fill="#FFE0C8" class="ink-thin" />
        <path d="M78 96 C78 66, 158 66, 158 96 C158 124, 140 142, 118 142 C96 142, 78 124, 78 96 Z" fill="#FFE0C8" class="ink" />
        ${face}
        <!-- Spiky hair + headband -->
        <path d="M72 96 L64 76 L80 78 L74 54 L96 64 L104 36 L120 56 L136 32 L142 58 L164 48 L156 74 L174 76 L162 96 C154 84, 146 80, 138 92 C130 78, 120 78, 112 92 C104 78, 94 78, 86 92 Z" fill="#1E2235" class="ink" />
        <path d="M80 79 Q118 72 156 79" fill="none" stroke="var(--stix-primary, #E11D48)" stroke-width="5.5" stroke-linecap="round" />
      `;
    case "neko-dev":
      return `
        <!-- Wagging tail -->
        <path d="M160 180 C184 180, 198 158, 190 138 C186 128, 173 132, 176 144 C180 156, 172 168, 158 168 Z" fill="#F8FAFC" class="ink" />
        <!-- Legs & Hoodie torso -->
        <path d="M98 186 L96 204 C96 208, 108 208, 108 204 L108 186 Z" fill="#1E2235" class="ink" />
        <path d="M128 186 L128 204 C128 208, 140 208, 140 204 L138 186 Z" fill="#1E2235" class="ink" />
        <path d="M82 138 C74 158, 76 184, 84 188 L152 188 C160 184, 162 158, 154 138 Z" fill="#23263A" class="ink" />
        <path d="M82 146 C66 154, 66 168, 76 174 L84 168" fill="#23263A" class="ink" />
        <circle cx="77" cy="173" r="7.5" fill="#FFFFFF" class="ink-thin" />
        <path d="M154 146 C170 154, 170 168, 160 174 L152 168" fill="#23263A" class="ink" />
        <circle cx="159" cy="173" r="7.5" fill="#FFFFFF" class="ink-thin" />
        <!-- Hood + Cat Ears -->
        <path d="M72 78 L66 36 L98 54 C112 48, 124 48, 138 54 L170 36 L164 78 C172 94, 172 126, 158 140 C138 148, 98 148, 78 140 C64 126, 64 94, 72 78 Z" fill="#1E2235" class="ink" />
        <polygon points="75,64 72,44 92,55" fill="var(--stix-primary, #FF6B9A)" class="ink-thin" />
        <polygon points="161,64 164,44 144,55" fill="var(--stix-primary, #FF6B9A)" class="ink-thin" />
        <path d="M107 62 L100 67 L107 72 M116 74 L120 60 M129 62 L136 67 L129 72" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Cat face -->
        <path d="M78 104 C78 78, 158 78, 158 104 C158 128, 140 140, 118 140 C96 140, 78 128, 78 104 Z" fill="#FFFFFF" class="ink" />
        ${face}
        <!-- Headphones -->
        <rect x="60" y="92" width="14" height="30" rx="7" fill="#334155" class="ink" />
        <circle cx="67" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)" />
        <rect x="162" y="92" width="14" height="30" rx="7" fill="#334155" class="ink" />
        <circle cx="169" cy="107" r="4.5" fill="var(--stix-secondary, #38BDF8)" />
      `;
    case "ignis":
      return `
        <!-- Billowing tails -->
        <path d="M98 176 C60 184, 34 156, 44 126 C52 134, 62 132, 62 118 C74 134, 86 154, 104 166 Z" fill="var(--stix-fx, #FB923C)" class="ink" />
        <path d="M44 126 C52 134, 62 132, 62 118 C54 114, 46 118, 44 126 Z" fill="#FEF3C7" />
        <path d="M142 174 C178 182, 206 154, 198 122 C188 130, 178 128, 176 114 C166 132, 154 152, 138 164 Z" fill="var(--stix-fx, #FB923C)" class="ink" />
        <path d="M198 122 C188 130, 178 128, 176 114 C184 110, 194 114, 198 122 Z" fill="#FEF3C7" />
        <!-- Robe -->
        <path d="M84 140 C74 164, 72 192, 82 200 L158 200 C168 192, 166 164, 156 140 Z" fill="var(--stix-primary, #DC2626)" class="ink" />
        <path d="M104 144 L120 198 L136 144 Z" fill="#450A0A" class="ink-thin" />
        <path d="M98 144 L112 198 M142 144 L128 198" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3.2" stroke-linecap="round" />
        <rect x="84" y="164" width="72" height="11" rx="4" fill="#292524" class="ink-thin" />
        <rect x="113" y="163" width="14" height="13" rx="3" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        <!-- Arms -->
        <path d="M84 146 C68 154, 68 168, 78 174 L88 168" fill="var(--stix-primary, #DC2626)" class="ink" />
        <circle cx="79" cy="173" r="6.5" fill="#1E1B18" class="ink-thin" />
        <path d="M156 146 C172 154, 172 168, 162 174 L152 168" fill="var(--stix-primary, #DC2626)" class="ink" />
        <circle cx="161" cy="173" r="6.5" fill="#1E1B18" class="ink-thin" />
        <!-- Chest fur -->
        <path d="M90 134 C96 152, 110 156, 120 150 C130 156, 144 152, 150 134 Z" fill="#FEF3C7" class="ink" />
        <!-- Head & Ears -->
        <path d="M78 88 L64 36 L102 62 C114 58, 126 58, 138 62 L176 36 L162 88 C168 106, 160 136, 120 138 C80 136, 72 106, 78 88 Z" fill="var(--stix-fx, #FB923C)" class="ink" />
        <polygon points="73,64 64,36 86,51" fill="#1E1B18" class="ink-thin" />
        <polygon points="167,64 176,36 154,51" fill="#1E1B18" class="ink-thin" />
        <polygon points="78,74 74,52 94,65" fill="#FEF3C7" />
        <polygon points="162,74 166,52 146,65" fill="#FEF3C7" />
        <path d="M79 108 C92 102, 108 112, 120 112 C132 112, 148 102, 161 108 C156 129, 140 138, 120 138 C100 138, 84 129, 79 108 Z" fill="#FEF3C7" class="ink-thin" />
        <path d="M120 68 C125 75, 125 83, 120 87 C115 83, 115 75, 120 68 Z" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        ${face}
      `;
  }
}

function renderPropOverlay(prop: StudioPropId): string {
  switch (prop) {
    case "none":
      return "";
    case "laptop":
      return `
        <g class="prop-fx">
          <rect x="68" y="160" width="96" height="44" rx="7" fill="#334155" class="ink" />
          <rect x="74" y="166" width="84" height="32" rx="4" fill="#1E293B" />
          <path d="M104 176 L96 182 L104 188 M113 189 L118 175 M126 176 L134 182 L126 188" fill="none" stroke="var(--stix-fx, #22D3EE)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          <rect x="60" y="200" width="120" height="8" rx="4" fill="#475569" class="ink" />
        </g>
      `;
    case "flask":
      return `
        <g class="prop-fx">
          <rect x="172" y="88" width="12" height="8" rx="2" fill="#D97706" class="ink-thin" />
          <rect x="173" y="95" width="10" height="11" fill="#E0F2FE" class="ink-thin" />
          <circle cx="178" cy="120" r="18" fill="#E0F2FE" fill-opacity="0.78" class="ink" />
          <path d="M162 119 C169 115, 187 123, 194 119 C195 131, 187 136, 178 136 C169 136, 161 131, 162 119 Z" fill="var(--stix-secondary, #A855F7)" />
          <circle cx="176" cy="78" r="3.8" fill="var(--stix-accent, #FACC15)" />
        </g>
      `;
    case "flame":
      return `
        <g class="prop-fx">
          <path d="M54 134 C38 124, 38 102, 52 88 C54 100, 62 96, 66 80 C76 100, 74 124, 58 134 Z" fill="var(--stix-fx, #FB923C)" class="ink" />
          <circle cx="56" cy="116" r="7" fill="var(--stix-accent, #FACC15)" />
        </g>
      `;
    case "shield":
      return `
        <g class="prop-fx">
          <path d="M120 144 L152 156 L148 188 C144 202, 132 210, 120 214 C108 210, 96 202, 92 188 L88 156 Z" fill="var(--stix-secondary, #6366F1)" fill-opacity="0.9" class="ink" />
          <path d="M114 176 L114 170 C114 166, 126 166, 126 170 L126 176" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="3.5" stroke-linecap="round" />
          <rect x="110" y="175" width="20" height="16" rx="4" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
          <circle cx="120" cy="183" r="2.2" fill="#161824" />
        </g>
      `;
    case "question":
      return `
        <g class="prop-fx">
          <path d="M180 42 C180 32, 198 32, 198 44 C198 52, 188 53, 188 61" fill="none" stroke="var(--stix-accent, #FACC15)" stroke-width="5.5" stroke-linecap="round" />
          <circle cx="188" cy="71" r="3.5" fill="var(--stix-accent, #FACC15)" />
        </g>
      `;
    case "hearts":
      return `
        <g class="prop-fx">
          <path d="M44 68 C44 61, 54 61, 54 68 C54 61, 64 61, 64 68 C64 76, 54 82, 54 82 C54 82, 44 76, 44 68 Z" fill="var(--stix-primary, #FF3D6E)" class="ink-thin" />
          <polygon points="188,60 191,68 199,70 191,73 188,81 185,73 177,70 185,68" fill="var(--stix-accent, #FACC15)" class="ink-thin" />
        </g>
      `;
  }
}

function getMotionCss(
  motion: StudioMotionId,
  durationMs: number,
  rootClass: string,
  keyframesPrefix: string,
  forReact: boolean
): string {
  const kfBody = `${keyframesPrefix}-body`;
  const kfProp = `${keyframesPrefix}-prop`;

  const bodyRule: Record<StudioMotionId, string> = {
    float: `@keyframes ${kfBody}{0%,100%{transform:translateY(0px)}50%{transform:translateY(-5px)}}`,
    bounce: `@keyframes ${kfBody}{0%,100%{transform:translateY(0px) scale(1)}45%{transform:translateY(-9px) scale(1.02)}}`,
    shake: `@keyframes ${kfBody}{0%,100%{transform:translate(0px,0px)}22%{transform:translate(-3px,-1px)}44%{transform:translate(3px,1px)}66%{transform:translate(-2px,1px)}}`,
    tilt: `@keyframes ${kfBody}{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}`,
    pulse: `@keyframes ${kfBody}{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}`,
    breathe: `@keyframes ${kfBody}{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03)}}`,
  };

  const animBody = `${kfBody} calc(${durationMs}ms / var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)`;
  const animProp = `${kfProp} calc(${durationMs}ms / var(--stix-speed, 1)) ease-in-out var(--stix-iterations, infinite)`;

  const playCss = forReact
    ? `
      @media (prefers-reduced-motion: no-preference) {
        ${rootClass}[data-stix-state="playing"][data-stix-rm="auto"] .char-rig { animation: ${animBody}; }
        ${rootClass}[data-stix-state="playing"][data-stix-rm="auto"] .prop-fx { animation: ${animProp}; }
      }
      ${rootClass}[data-stix-state="playing"][data-stix-rm="never"] .char-rig { animation: ${animBody}; }
      ${rootClass}[data-stix-state="playing"][data-stix-rm="never"] .prop-fx { animation: ${animProp}; }
    `
    : `
      @media (prefers-reduced-motion: no-preference) {
        ${rootClass} .char-rig { animation: ${animBody}; }
        ${rootClass} .prop-fx { animation: ${animProp}; }
      }
    `;

  return `
    ${rootClass} .ink { stroke: var(--stix-ink, #161824); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
    ${rootClass} .ink-thin { stroke: var(--stix-ink, #161824); stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; }
    ${rootClass} .char-rig { transform-box: fill-box; transform-origin: 50% 88%; }
    ${rootClass} .prop-fx { transform-box: fill-box; transform-origin: center; }
    ${playCss}
    ${bodyRule[motion]}
    @keyframes ${kfProp}{0%,100%{transform:translateY(0px) scale(1)}50%{transform:translateY(-4px) scale(1.06)}}
  `.trim();
}

export function buildStudioInnerMarkup(
  config: StudioConfig,
  forReact: boolean
): { css: string; bodyMarkup: string } {
  const id = slugifyStickerId(config.name);
  const rootClass = `.anistix-${id}`;
  const css = getMotionCss(
    config.motion,
    config.durationMs,
    rootClass,
    `anistix-${id}`,
    forReact
  );

  const bodyMarkup = `
    <ellipse cx="120" cy="212" rx="54" ry="8.5" fill="#161824" opacity="0.14" />
    <g class="char-rig">
      ${renderMascotBody(config.mascot, config.expression)}
    </g>
    ${renderPropOverlay(config.prop)}
  `.trim();

  return { css, bodyMarkup };
}

export function buildStudioStandaloneSvg(config: StudioConfig): string {
  const id = slugifyStickerId(config.name);
  const { css, bodyMarkup } = buildStudioInnerMarkup(config, false);
  const p = config.palette;
  const styleVars = `--stix-primary: ${p.primary}; --stix-secondary: ${p.secondary}; --stix-accent: ${p.accent}; --stix-ink: ${p.ink}; --stix-fx: ${p.fx};`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" class="anistix-sticker anistix-${id}" style="${styleVars}">
  <style>
${css}
  </style>
  ${bodyMarkup}
</svg>
`;
}

export function buildStudioTsxSnippet(config: StudioConfig): string {
  const id = slugifyStickerId(config.name);
  const componentName = toComponentName(config.name);
  const { css, bodyMarkup } = buildStudioInnerMarkup(config, true);

  const jsxBody = bodyMarkup
    .replace(/\sclass="/g, ' className="')
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/fill-opacity=/g, "fillOpacity=");

  const paletteObj: StickerPaletteTokens = config.palette;

  return `import { StickerBase, type StickerProps } from "@anistix/react";

const DEFAULT_PALETTE = ${JSON.stringify(paletteObj)};

export function ${componentName}({
  palette,
  trigger = "${config.trigger}",
  ...props
}: StickerProps) {
  return (
    <StickerBase
      stickerId="${id}"
      viewBox="0 0 240 240"
      defaultDurationMs={${config.durationMs}}
      defaultTrigger="${config.trigger}"
      trigger={trigger}
      palette={{ ...DEFAULT_PALETTE, ...palette }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: ${JSON.stringify(css)} }} />
      ${jsxBody}
    </StickerBase>
  );
}
`;
}

export function buildStudioMetaJson(config: StudioConfig): string {
  const mascotInfo = getMascotOption(config.mascot);
  const id = slugifyStickerId(config.name);
  const componentName = toComponentName(config.name);

  return JSON.stringify(
    {
      id,
      name: config.name.trim() || "Custom Sticker",
      componentName,
      description: `Custom ${mascotInfo.label} remix (${config.expression}, ${config.prop}, ${config.motion}) created in AniStix Studio.`,
      pack: mascotInfo.id,
      mascot: mascotInfo.label,
      world: mascotInfo.world,
      tags: ["custom", config.expression, config.motion],
      triggers: ["loop", "hover", "click", "mount", "inView"],
      defaultTrigger: config.trigger,
      defaultDurationMs: config.durationMs,
      viewBox: "0 0 240 240",
      paletteTokens: ["primary", "secondary", "accent", "ink", "fx"],
      palettePresets: [
        {
          id: "default",
          name: "Studio Custom",
          tokens: config.palette,
        },
      ],
      author: { name: "AniStix Studio", github: "anistix" },
      license: "MIT",
      version: "0.1.0",
    },
    null,
    2
  );
}
