import type { CSSProperties } from "react";
import imageSizes from "@/content/images.generated.json";

type Props = {
  /** Figma layer name without the size suffix, e.g. "footer-ui-01" */
  name: string;
  /** Sub-folder inside /images, e.g. "components" */
  dir?: string;
  /** Meaningful description; pass "" only for purely decorative images */
  alt: string;
  /** Use "eager" only for images on the first screen */
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
  style?: CSSProperties;
};

const known = imageSizes as Record<string, { width: number; height: number }>;

/** Breakpoints from BRIEF §3 — each screen size loads only its own file. */
const SOURCES = [
  { size: "desktop", media: "(min-width: 1440px)" },
  { size: "tablet", media: "(min-width: 834px)" },
] as const;

function file(base: string, size: string) {
  const url = `${base}-${size}.webp`;
  const dims = known[url];
  if (!dims) throw new Error(`ResponsiveImage: missing ${url}. Add it to the manifest and run \`npm run images\`.`);
  return { url, ...dims };
}

/**
 * <picture> with the -desktop / -tablet / -mobile WebP files (BRIEF §7).
 * Phones get -mobile (2×) or -mobile@3x (3× screens) when the 3× file exists.
 * width/height come from the generated sizes file, so the layout never jumps.
 */
export default function ResponsiveImage({
  name,
  dir,
  alt,
  loading = "lazy",
  fetchPriority,
  className,
  style,
}: Props) {
  const base = `/images/${dir ? `${dir}/` : ""}${name}`;
  const mobile = file(base, "mobile");
  const mobile3x = known[`${base}-mobile@3x.webp`] ? `${base}-mobile@3x.webp` : undefined;

  return (
    <picture>
      {SOURCES.map(({ size, media }) => {
        const f = file(base, size);
        return <source key={size} media={media} srcSet={f.url} width={f.width} height={f.height} />;
      })}
      <img
        src={mobile.url}
        srcSet={mobile3x ? `${mobile.url} 2x, ${mobile3x} 3x` : undefined}
        width={mobile.width}
        height={mobile.height}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}
