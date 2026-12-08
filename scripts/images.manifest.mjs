/**
 * Image manifest for scripts/build-images.mjs.
 *
 * Each entry turns one PNG from ../Assets into one WebP in public/.
 * `displayWidth` is the width the image is shown at in its Figma frame;
 * the WebP is exported at 2× that width (never upscaled past the source),
 * at quality 90. Phones also get a 3× file (name-mobile@3x.webp) when the
 * source is big enough — <ResponsiveImage> serves it to 3× screens.
 *
 * Add entries section by section as the site is built.
 */

const SIZES = ["desktop", "tablet", "mobile"];

/**
 * One image that exists as name-desktop / name-tablet / name-mobile,
 * plus name-mobile@3x for 3× phone screens.
 * @param {string} name  Figma layer name without the size suffix
 * @param {{desktop:number, tablet:number, mobile:number}} widths  display widths (px) per frame
 * @param {{dir?: string}} [opts]  sub-folder inside images/ (e.g. "components")
 */
function responsive(name, widths, opts = {}) {
  const dir = opts.dir ? `${opts.dir}/` : "";
  return [
    ...SIZES.map((size) => ({
      src: `images/${dir}${name}-${size}.png`,
      out: `images/${dir}${name}-${size}.webp`,
      displayWidth: widths[size],
    })),
    mobile3x(`images/${dir}${name}-mobile.png`, `images/${dir}${name}-mobile@3x.webp`, widths.mobile),
  ];
}

/** 3× phone file; skipped by the build when the source is too small. */
function mobile3x(src, out, displayWidth) {
  return { src, out, displayWidth, scale: 3, optional: true };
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

  // ── Home · About Section (About Intro) ────────────────────
  // Profile photo: 384×527 (desktop) / 268×336 (tablet) / 175×232 (mobile)
  ...responsive("profile-photo", { desktop: 384, tablet: 268, mobile: 175 }),
  // Visual Marquee photos: 237×168 (desktop, tablet) / 160×113 (mobile)
  ...["01", "02", "03", "04", "05", "06"].flatMap((n) =>
    responsive(`about-photo-${n}`, { desktop: 237, tablet: 237, mobile: 160 }),
  ),

  // ── Home · About Section (Testimonial) ───────────────────
  // Author photo: 50×50 circle at every size. Only the -desktop file exists in Assets,
  // and the same image is used for all sizes, so one 100px file.
  // Testimonial avatar: off for now (permission not confirmed). To bring it back:
  // { src: "images/testimonial-avatar-desktop.png", out: "images/testimonial-avatar.webp", width: 100 },

  // ── Case study · Moneyx ───────────────────────────────────
  // Hero image: 1200×584 (desktop) / 754×440 (tablet) / 342×356 (mobile), radius 28
  ...responsive("moneyx-cs-hero", { desktop: 1200, tablet: 754, mobile: 342 }),
  // Solution: intro image 1104 (desktop) / 754 (tablet) / 342 (mobile)
  ...responsive("moneyx-cs-solution", { desktop: 1104, tablet: 754, mobile: 342 }),
  // Solution → Forms: currency exchange screen, same widths. In Assets the file is
  // named moneyx-cs-forms-after-*.png; the Figma layer (and the WebP) is
  // moneyx-cs-currency-exchange-*.
  ...[
    ["desktop", 1104],
    ["tablet", 754],
    ["mobile", 342],
  ].map(([size, displayWidth]) => ({
    src: `images/moneyx-cs-forms-after-${size}.png`,
    out: `images/moneyx-cs-currency-exchange-${size}.webp`,
    displayWidth,
  })),
  mobile3x("images/moneyx-cs-forms-after-mobile.png", "images/moneyx-cs-currency-exchange-mobile@3x.webp", 342),
  // Solution → Design System: 1200 (desktop) / 754 (tablet) / 342 (mobile)
  ...responsive("moneyx-cs-design-system", { desktop: 1200, tablet: 754, mobile: 342 }),
  // Before / After comparisons (Forms, Tables, Dashboard): the image fills the
  // window width — 1032 (desktop) / 698 (tablet) / 318 (mobile). Before images
  // are taller and scroll inside the window; After images fit it exactly.
  ...["forms", "tables", "dashboards"].flatMap((n) =>
    ["before", "after"].flatMap((state) =>
      responsive(`moneyx-cs-${n}-${state}`, { desktop: 1032, tablet: 698, mobile: 318 }, { dir: "components" }),
    ),
  ),

  // ── Footer · Animated Background (both pages) ─────────────
  // Column width in Figma: 443 (desktop) / 256.57 (tablet) / 116.38 (mobile)
  ...["01", "02", "03", "04", "05", "06", "07"].flatMap((n) =>
    responsive(`footer-ui-${n}`, { desktop: 443, tablet: 256.57, mobile: 116.38 }),
  ),
];
