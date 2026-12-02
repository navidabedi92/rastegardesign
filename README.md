# Zahra — portfolio site

Next.js (App Router, static export) + plain CSS with custom properties.
Design source: Figma file "Portfolio" — see `../Design-Docs/BRIEF.md`.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
cd site
npm install
npm run dev          # http://localhost:3000
```

Static build (plain HTML/CSS/JS in `out/`):

```bash
npm run build
npm start            # serves out/ on http://localhost:3000
```

## Images

Originals stay in `../Assets/` and are never edited. To (re)generate the WebP files in `public/`:

```bash
npm run images
```

`scripts/images.manifest.mjs` lists which PNGs are converted and at what size
(2× the width shown in Figma). The script also writes `src/content/images.generated.json`,
which `<ResponsiveImage>` reads for `srcset`, `width` and `height`.

## Samples to replace later

- `src/app/icon.svg`, `src/app/apple-icon.png` — sample favicon (ZR logo on black)
- `src/app/opengraph-image.jpg` (+ `.alt.txt`) — sample Open Graph image, 1200×630
- `src/content/site.ts` — LinkedIn URL and CV link are placeholders
- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) once the domain is known, so the Open Graph image gets the right absolute URL

## Where things live

| What | Where |
| --- | --- |
| Design tokens (colors, type, spacing, layout per breakpoint) | `src/styles/tokens.css` |
| Links, email (used by every Contact button), CV, nav items | `src/content/site.ts` |
| Projects / case studies | `src/content/projects.ts` |
| Footer copy + background layout | `src/content/footer.ts` |
| Components | `src/components/` |
| Icons exported from Figma | `public/icons/` |
