import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick after critique (candidates.md #8): the router's own grudge about its network name.
const LINE =
  "I die at the finale every night because you named the network 'Router Is Dumb' and I have to read it every day.";

const MAX_CHARS = 280;
if (LINE.trim().length === 0 || LINE.length > MAX_CHARS || LINE.includes("\n")) {
  throw new Error(`line must be one non-blank line of at most ${MAX_CHARS} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
