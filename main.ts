// Astral Age Sprint: One Minute of Star Magic
// Entry program: copies the sheet of stills (keyframes.jpg) to the output
// path make.fun expects and prints that path. Standard library only.
import { copyFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sheet = join(here, "keyframes.jpg");
// Gate self-check: the sheet must be at most 1 MiB, or the entry is refused.
const size = statSync(sheet).size;
if (size > 1048576) {
  throw new Error(`keyframes.jpg is ${size} bytes, over the 1 MiB gate cap`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const out = join(outDir, "entry.png");
copyFileSync(sheet, out);
console.log(out);
