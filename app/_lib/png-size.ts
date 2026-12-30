import { readFileSync } from "node:fs";
import path from "node:path";

// Width over height of a PNG in /public, read from its header at build time.
// The page uses it to size each logo before the file arrives, so the moving
// strip never changes width while it loads.
export function pngRatio(publicPath: string): number {
  const buf = readFileSync(path.join(process.cwd(), "public", publicPath));
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return Math.round((width / height) * 1000) / 1000;
}
