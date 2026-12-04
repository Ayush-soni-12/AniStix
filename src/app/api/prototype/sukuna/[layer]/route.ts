import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_LAYERS = new Set([
  "head-base.png",
  "head-master.png",
  "hair-top.png",
  "torso-idle.png",
  "torso-domain.png",
  "hands-domain.png",
  "torso-slash.png",
  "arm-right-claw.png",
  "torso-throne.png",
  "arm-right-throne.png",
  "eyes-calm.png",
  "eyes-manic.png",
  "eyes-blink.png",
  "mouth-smirk.png",
  "mouth-laugh.png",
  "mouth-grit.png",
  "battle-body.png",
  "battle-hair.png",
  "battle-demon.png",
  "battle-eyes-open.png",
  "battle-eyes-blink.png",
  "battle-mouth-grin.png",
  "blood-screen-fx.png",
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
    "sukuna-local",
    "rig",
    layer
  );

  if (!fs.existsSync(assetPath)) {
    return NextResponse.json(
      { error: "Sukuna rig layer not present locally" },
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
