import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_LAYERS = new Set([
  "torso-idle.png",
  "torso-writing.png",
  "head-base.png",
  "head-master.png",
  "hair-top.png",
  "arm-right-pen.png",
  "arm-left-book.png",
  "eyes-calm.png",
  "eyes-angry.png",
  "eyes-shock.png",
  "eyes-blink.png",
  "mouth-smirk.png",
  "mouth-tense.png",
  "mouth-laugh.png",
]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ layer: string }> }
) {
  const { layer } = await context.params;

  if (!ALLOWED_LAYERS.has(layer)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const assetPath = path.join(
    process.cwd(),
    "prototypes",
    "light-local",
    "rig-v2",
    layer
  );

  if (!fs.existsSync(assetPath)) {
    return NextResponse.json(
      { error: "Rig v2 layer not present locally" },
      { status: 404 }
    );
  }

  const buffer = fs.readFileSync(assetPath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

