#!/usr/bin/env node
/**
 * Converts the original PNGs in ../Assets into WebP files in public/.
 * The originals are never modified.
 *
 *   npm run images                     # uses ../Assets
 *   ASSETS_DIR=/path/to/Assets npm run images
 *
 * Rules (BRIEF §7): WebP at quality 90, 2× the width shown in the Figma frame,
 * plus a 3× file for phones (entries marked `optional`), never larger than the
 * source. A 3× file is only made when the source is big enough; otherwise it is
 * skipped (and any old copy removed) and the page falls back to the 2× file.
 * Missing sources are reported, not replaced.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { images } from "./images.manifest.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = resolve(process.env.ASSETS_DIR ?? join(root, "..", "Assets"));
const publicDir = join(root, "public");

// Real pixel sizes of every WebP, read by <ResponsiveImage> for srcset/width/height.
const sizesFile = join(root, "src", "content", "images.generated.json");
const sizes = existsSync(sizesFile) ? JSON.parse(readFileSync(sizesFile, "utf8")) : {};

const missing = [];
const undersized = [];
const skipped = [];
let written = 0;

for (const entry of images) {
  const src = join(assetsDir, entry.src);
  const out = join(publicDir, entry.out);

  if (!existsSync(src)) {
    missing.push(entry.src);
    continue;
  }

  // `width`: exact output width (e.g. low-quality backgrounds); otherwise `scale` (default 2) × the Figma display width
  const target = entry.width ?? Math.round(entry.displayWidth * (entry.scale ?? 2));
  const meta = await sharp(src, { limitInputPixels: false }).metadata();
  if (entry.optional && meta.width < target) {
    // Not enough pixels for this extra density: drop it so the page uses the 2× file.
    rmSync(out, { force: true });
    delete sizes["/" + entry.out];
    skipped.push(`${entry.out} (source ${meta.width}px, needs ${target}px)`);
    continue;
  }
  if (!entry.width && meta.width < target) undersized.push(`${entry.src} (${meta.width}px, needs ${target}px)`);

  mkdirSync(dirname(out), { recursive: true });
  let image = sharp(src, { limitInputPixels: false }).resize({ width: target, withoutEnlargement: true });
  if (entry.highlights) image = await applyHighlights(image, entry.highlights);
  const info = await image.webp({ quality: entry.quality ?? 90, effort: 6 }).toFile(out);
  sizes["/" + entry.out] = { width: info.width, height: info.height };
  written++;
}

/**
 * Approximation of Figma's image adjustment "Highlights" (-1 … 1):
 * tones above the midpoint are compressed (negative) or expanded (positive).
 */
async function applyHighlights(image, amount) {
  const { data, info } = await image.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const factor = 1 + amount * 0.5;
  for (let i = 0; i < data.length; i++) {
    const v = data[i] / 255;
    if (v > 0.5) data[i] = Math.round(Math.min(1, 0.5 + (v - 0.5) * factor) * 255);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
}

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(sizesFile, JSON.stringify(sorted, null, 2) + "\n");

console.log(`✔ ${written} WebP file(s) written to public/`);
if (undersized.length) {
  console.warn(`\n⚠ Source smaller than 2× display size (kept at source size):\n  ${undersized.join("\n  ")}`);
}
if (skipped.length) {
  console.warn(`\nℹ 3× file skipped, source too small (2× file is used instead):\n  ${skipped.join("\n  ")}`);
}
if (missing.length) {
  console.error(`\n✖ Missing in ${assetsDir}:\n  ${missing.join("\n  ")}`);
  process.exitCode = 1;
}
