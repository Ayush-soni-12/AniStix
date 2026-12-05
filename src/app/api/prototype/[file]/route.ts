import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_FILES = new Set([
  "light-smirk.png",
  "light-writing.png",
  "light-shocked.png",
  "light-laugh.png",
]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;

  if (!ALLOWED_FILES.has(file)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const assetPath = path.join(
    process.cwd(),
    "prototypes",
    "light-local",
    "poses",
    file
  );

  if (!fs.existsSync(assetPath)) {
    return NextResponse.json(
      { error: "Prototype asset not present locally" },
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

