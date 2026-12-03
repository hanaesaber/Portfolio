import { existsSync } from "node:fs";
import path from "node:path";

/** True when a "/..." path points at a real file in /public. Server-only. */
export function publicFileExists(src: string | undefined) {
  if (!src) return false;
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}
