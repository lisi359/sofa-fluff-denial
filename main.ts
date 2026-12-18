// Sofa Fluff Denial: writes the entry picture to /output/entry.png.
//
// The picture (entry.jpg, 1024x1024 JPEG) ships in this repository beside
// this file: a golden retriever sitting proudly amid exploded sofa cushion
// fluff, pretending nothing happened. The gate accepts a whole PNG or JPEG
// at /output/entry.png, so the program copies the shipped JPEG bytes there.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");

let target = "/output/entry.png";
try {
  mkdirSync("/output", { recursive: true });
  copyFileSync(source, target);
} catch {
  // Local runs without a writable /output fall back to ./output/entry.png.
  target = join(process.cwd(), "output", "entry.png");
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
}
console.log(`wrote ${target}`);
