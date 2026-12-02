/**
 * Image manifest for scripts/build-images.mjs.
 *
 * Each entry turns one PNG from ../Assets into one WebP in public/.
 * `displayWidth` is the width the image is shown at in its Figma frame;
 * the WebP is exported at 2× that width (never upscaled past the source).
 *
 * Add entries section by section as the site is built.
 */

const SIZES = ["desktop", "tablet", "mobile"];

/**
 * One image that exists as name-desktop / name-tablet / name-mobile.
 * @param {string} name  Figma layer name without the size suffix
 * @param {{desktop:number, tablet:number, mobile:number}} widths  display widths (px) per frame
 * @param {{dir?: string}} [opts]  sub-folder inside images/ (e.g. "components")
 */
function responsive(name, widths, opts = {}) {
  const dir = opts.dir ? `${opts.dir}/` : "";
  return SIZES.map((size) => ({
    src: `images/${dir}${name}-${size}.png`,
    out: `images/${dir}${name}-${size}.webp`,
    displayWidth: widths[size],
  }));
}

/**
 * One file used at every size (no -desktop/-tablet/-mobile), exported at a fixed width.
 * @param {string} name
 * @param {{width:number, quality?:number, highlights?:number}} opts
 */
function single(name, opts) {
  return [{ src: `images/${name}.png`, out: `images/${name}.webp`, ...opts }];
}

export const images = [
  // ── Home · Work Section (Project Card) ────────────────────
  // Mockup in the middle of the card: 448 (desktop) / 300 (tablet) / 318 (mobile) wide
  ...["moneyx-card", "maknak-card", "barqarar-card"].flatMap((n) =>
    responsive(n, { desktop: 448, tablet: 300, mobile: 318 }),
  ),
  // Card background: shown blurred (CSS blur 20px), so a small low-quality file is enough.
  // Maknak and Barqarar have Figma's image adjustment "Highlights -1".
  ...single("moneyx-card-bg", { width: 800, quality: 50 }),
  ...single("maknak-card-bg", { width: 800, quality: 50, highlights: -1 }),
  ...single("barqarar-card-bg", { width: 800, quality: 50, highlights: -1 }),

  // ── Home · Hero ───────────────────────────────────────────
  // Avatar Container → 74×74 circle (already cut out, transparent corners)
  ...responsive("avatar", { desktop: 74, tablet: 74, mobile: 74 }),

  // ── Footer · Animated Background (both pages) ─────────────
  // Column width in Figma: 443 (desktop) / 256.57 (tablet) / 116.38 (mobile)
  ...["01", "02", "03", "04", "05", "06", "07"].flatMap((n) =>
    responsive(`footer-ui-${n}`, { desktop: 443, tablet: 256.57, mobile: 116.38 }),
  ),
];
