// Astral Age Sprint: One Minute of Star Magic
// Entry program: hands in the sheet of 8 stills (keyframes.jpg) as the
// entry image. The judge sees this sheet, not the video itself.
// Standard library only; runs on Node 22.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sheet = join(here, "keyframes.jpg");

// The gate refuses a sheet over 1 MiB, so check before copying.
const bytes = statSync(sheet).size;
if (bytes > 1048576) {
  throw new Error(`keyframes.jpg is ${bytes} bytes, over the 1 MiB gate cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.png");
copyFileSync(sheet, out);
// Confirm the copy is whole before reporting the path.
if (statSync(out).size !== bytes) {
  throw new Error(`copied entry.png is ${statSync(out).size} bytes, expected ${bytes}`);
}
console.log(out);
