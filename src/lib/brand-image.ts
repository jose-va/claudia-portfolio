import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Monograma "CL" (public/logo.svg) en blanco, como data URI para ImageResponse. */
export async function whiteLogoDataUri() {
  const svg = await readFile(join(process.cwd(), "public/logo.svg"), "utf8");
  const white = svg.replaceAll('fill="#080808"', 'fill="#ffffff"');
  return `data:image/svg+xml;base64,${Buffer.from(white).toString("base64")}`;
}

/** Proporción del monograma (548 × 352). */
export const LOGO_RATIO = 548 / 352;
