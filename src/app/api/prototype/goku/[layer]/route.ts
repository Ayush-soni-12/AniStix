import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_LAYERS = new Set([
  "torso-idle.png",
  "torso-powerup.png",
  "head-base.png",
  "head-base-ssj.png",
  "head-master.png",
  "hair-top.png",
  "hair-ssj.png",
  "arm-right-powerup.png",
  "arm-left-powerup.png",
  "eyes-calm.png",
  "eyes-glare.png",
  "eyes-closed.png",
  "eyes-angry.png",
  "eyes-wide.png",
  "eyes-ssj.png",
  "mouth-grin.png",
  "mouth-grit.png",
  "mouth-smirk.png",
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
    "goku-local",
    "rig",
    layer
  );

  if (!fs.existsSync(assetPath)) {
    return NextResponse.json(
      { error: "Goku rig layer not present locally" },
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
