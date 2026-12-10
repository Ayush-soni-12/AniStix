import type { StickerProps } from "../../types";

interface QuoteArtwork {
  label: string;
  outline: string;
  lines: readonly string[];
  x: number;
  y: number;
  lineHeight: number;
  fontSize: number;
}

function QuoteSticker({
  artwork,
  size = 120,
  width = size,
  height = size,
  ...props
}: StickerProps & { artwork: QuoteArtwork }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width={width}
      height={height}
      role="img"
      aria-label={artwork.label}
      {...props}
    >
      <path d={artwork.outline} fill="#fafafa" stroke="#fff" strokeWidth="15" strokeLinejoin="round" />
      <path d={artwork.outline} fill="#fafafa" stroke="#171717" strokeWidth="3.5" strokeLinejoin="round" />
      <text
        fill="#171717"
        fontFamily="Comic Sans MS, Comic Sans, Arial, sans-serif"
        fontSize={artwork.fontSize}
        fontStyle="italic"
        fontWeight="900"
        textAnchor="middle"
      >
        {artwork.lines.map((line, index) => (
          <tspan key={line} x={artwork.x} y={artwork.y + index * artwork.lineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

const liveOrDieArtwork: QuoteArtwork = {
  label: "Live or die... it's up to you!!!",
  outline: "M 23,31 L 53,28 L 64,12 L 88,23 L 112,12 L 132,22 L 164,15 L 176,32 L 212,36 L 205,58 L 228,74 L 219,104 L 230,126 L 211,151 L 217,177 L 180,186 L 172,210 L 139,200 L 113,221 L 91,202 L 62,210 L 51,188 L 20,182 L 31,154 L 12,131 L 22,105 L 11,78 L 25,61 Z",
  lines: ["LIVE OR", "DIE...", "IT'S UP", "TO YOU!!!"],
  x: 120,
  y: 77,
  lineHeight: 29,
  fontSize: 26,
};

export function LiveOrDie(props: StickerProps) {
  return <QuoteSticker artwork={liveOrDieArtwork} {...props} />;
}

const helpingTheWeakArtwork: QuoteArtwork = {
  label: "Helping the weak is the duty of those born with strength.",
  outline: "M 22,51 Q 22,17 59,16 L 177,16 Q 217,16 218,52 L 218,157 Q 218,190 186,193 L 163,193 L 181,223 L 132,193 L 59,193 Q 22,193 22,154 Z",
  lines: ["HELPING", "THE WEAK", "IS THE DUTY", "OF THOSE BORN", "WITH STRENGTH."],
  x: 120,
  y: 54,
  lineHeight: 24,
  fontSize: 18,
};

export function HelpingTheWeak(props: StickerProps) {
  return <QuoteSticker artwork={helpingTheWeakArtwork} {...props} />;
}

const bestLifeArtwork: QuoteArtwork = {
  label: "...I'm living my best life.",
  outline: "M 49,76 C 48,47 79,31 110,41 C 137,24 177,32 188,63 C 219,69 234,93 222,117 C 235,144 209,169 182,168 C 167,193 131,197 106,183 C 94,191 81,190 69,187 Q 48,202 23,202 Q 43,188 48,174 Q 42,168 38,159 C 8,147 5,120 23,101 C 23,87 34,76 49,76 Z",
  lines: ["...I'M", "LIVING MY", "BEST LIFE."],
  x: 120,
  y: 88,
  lineHeight: 29,
  fontSize: 25,
};

export function BestLife(props: StickerProps) {
  return <QuoteSticker artwork={bestLifeArtwork} {...props} />;
}

const nahLarpArtwork: QuoteArtwork = {
  label: "Nah, I'd LARP.",
  outline: "M 31,58 Q 55,28 129,15 Q 167,19 203,60 L 211,115 Q 208,161 176,179 L 125,189 L 86,219 L 94,188 Q 54,180 33,153 Q 21,115 31,58 Z",
  lines: ["NAH,", "I'D", "LARP."],
  x: 119,
  y: 75,
  lineHeight: 37,
  fontSize: 33,
};

export function NahLarp(props: StickerProps) {
  return <QuoteSticker artwork={nahLarpArtwork} {...props} />;
}

const huhArtwork: QuoteArtwork = {
  label: "HUH?",
  outline: "M 19,110 C 19,66 66,41 121,44 C 178,46 221,72 221,114 C 221,155 176,180 124,180 L 96,180 Q 72,201 49,205 Q 62,189 63,169 C 36,157 19,136 19,110 Z",
  lines: ["HUH?"],
  x: 120,
  y: 130,
  lineHeight: 55,
  fontSize: 55,
};

export function Huh(props: StickerProps) {
  return <QuoteSticker artwork={huhArtwork} {...props} />;
}

const myEnemiesAreManyArtwork: QuoteArtwork = {
  label: "My enemies are many, my equals are none.",
  outline: "M 24,42 Q 72,35 120,17 Q 168,35 216,42 L 210,119 Q 204,181 120,222 Q 36,181 30,119 Z",
  lines: ["MY ENEMIES", "ARE MANY,", "MY EQUALS", "ARE NONE."],
  x: 120,
  y: 77,
  lineHeight: 28,
  fontSize: 20,
};

export function MyEnemiesAreMany(props: StickerProps) {
  return <QuoteSticker artwork={myEnemiesAreManyArtwork} {...props} />;
}

const nahArtwork: QuoteArtwork = {
  label: "Nah, I'd win.",
  outline: "M 31,58 Q 55,28 129,15 Q 167,19 203,60 L 211,115 Q 208,161 176,179 L 125,189 L 86,219 L 94,188 Q 54,180 33,153 Q 21,115 31,58 Z",
  lines: ["NAH,", "I'D", "WIN."],
  x: 119,
  y: 75,
  lineHeight: 37,
  fontSize: 33,
};

export function Nah(props: StickerProps) {
  return <QuoteSticker artwork={nahArtwork} {...props} />;
}
