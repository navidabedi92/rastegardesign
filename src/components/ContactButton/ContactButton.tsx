import type { CSSProperties } from "react";
import styles from "./ContactButton.module.css";

type Props = {
  href: string;
  label: string;
  /** Figma's Contact Button animation: particles and a light running along the border */
  animated?: boolean;
  className?: string;
};

/** Figma: Contact Button (State1) — pill button. Static (footer) or animated (hero). */
export default function ContactButton({ href, label, animated = false, className = "" }: Props) {
  if (!animated) {
    return (
      <a href={href} className={`${styles.button} ${className}`}>
        <img src="/icons/contact-stars.svg" alt="" width={160} height={56} className={styles.stars} />
        <img src="/icons/contact-glow.svg" alt="" width={184} height={74} className={styles.glow} />
        <img src="/icons/contact-glow.svg" alt="" width={184} height={74} className={styles.glow} />
        <span className={styles.pill}>{label}</span>
      </a>
    );
  }

  return (
    <a href={href} className={`${styles.button} ${styles.animated} ${className}`}>
      {/* Particles: start hidden behind the pill, drift outward and fade out */}
      <span className={styles.particles} aria-hidden="true">
        {PARTICLES.map((p) => (
          <span key={p.name} className={particleClass(p)} style={particleStyle(p)} />
        ))}
      </span>
      {/* A blurred light that circles the border endlessly */}
      <svg className={styles.trail} width={177} height={67} viewBox="0 0 177 67" aria-hidden="true">
        <path className={styles.trailOrbit} d={BORDER_PATH} pathLength={1} transform="translate(3 3)" />
      </svg>
      <span className={styles.pill}>{label}</span>
    </a>
  );
}

/* ── Figma data (Contact Button › State1) ────────────────────── */

/** Vector 1 / Vector 2 path, in the vector's own coordinates (placed at 3, 3) */
const BORDER_PATH =
  "M11.0935 1.60352C11.0935 1.60352 155.331 -1.71706 159.553 1.1986C164.83 4.84318 168.829 8.44758 168.829 9.66244C168.829 10.8773 171.949 37.639 168.003 51.5224C166.549 56.6381 159.532 59.9167 154.915 59.3093C150.297 58.7019 13.6374 61.1316 9.67936 59.3093C5.72127 57.487 2.42286 53.235 1.76318 52.0201C1.1035 50.8053 -0.875549 16.1818 0.443814 11.9298C1.49931 8.52821 11.0935 1.60352 11.0935 1.60352Z";

type Particle = {
  name: string;
  /** Position (top-left) and size in the 177×67 component */
  x: number;
  y: number;
  size: number;
  /** Figma offsets: start → middle → end */
  path: [number, number, number, number, number, number];
  /** Wave 1 moves in the first half of the 5s loop, wave 2 in the second half */
  wave: 1 | 2;
  /** Two particles reach their middle point later (at 3/4 of their move) */
  lateMiddle?: boolean;
};

const PARTICLES: Particle[] = [
  { name: "Star23", x: 21, y: 31, size: 4.9, wave: 1, path: [0, 0, 41, -44.029, 77.66, -59.317] },
  { name: "Star17", x: 11, y: 31, size: 4.9, wave: 1, path: [-3.519, 24.054, -34.61, -6.298, -52.291, -30.449] },
  { name: "Star08", x: 145, y: 12, size: 4.9, wave: 1, path: [0, 0, 32.175, -23.529, 59, -33] },
  { name: "Star12", x: 161, y: 28.7, size: 2.7, wave: 1, path: [0, 0, 31, -20, 60, -28] },
  { name: "Star01", x: 167, y: 29, size: 2, wave: 1, path: [0, 0, 27.077, -10, 49, -13] },
  { name: "Star14", x: 31, y: 17, size: 2, wave: 1, path: [0, 0, 27, -29, 50, -44] },
  { name: "Star02", x: 167, y: 48, size: 3, wave: 1, path: [0, 0, 19, 22, 29, 43] },
  { name: "Star06", x: 43, y: 33, size: 1, wave: 1, path: [98.235, 21.5, 116, 45, 123, 60] },
  { name: "Star21", x: 13, y: 56, size: 2, wave: 1, path: [0, 0, -32, -5, -54.91, -15.067] },
  { name: "Star10", x: 33, y: 59, size: 2, wave: 1, path: [0, 0, -29.768, 24.203, -55.072, 38.942] },
  { name: "Star15", x: 72, y: 58, size: 2, wave: 1, path: [14.784, -4.638, 1.377, 26.101, -18.391, 58.784] },
  { name: "Star18", x: 52.8, y: 31.5, size: 4, wave: 2, path: [4.235, -16.5, 25.36, -49.097, 45.414, -71.307] },
  { name: "Star09", x: 56.8, y: 31.5, size: 4, wave: 2, path: [-6.957, -14.494, 4.235, -54.5, 18.278, -81.994] },
  { name: "Star16", x: 14, y: 9, size: 3, wave: 2, path: [5.983, 11.965, -22.017, -4.035, -55.017, -30.555] },
  { name: "Star24", x: 10, y: 22, size: 4, wave: 2, path: [12.515, 4.281, -21.343, -2.036, -56.315, -12.782] },
  { name: "Star13", x: 37, y: 55, size: 4, wave: 2, path: [0, 0, -26, 27, -57, 39] },
  { name: "Star07", x: 94, y: 58, size: 2, wave: 2, path: [0, 0, -17, 25, -38, 47] },
  { name: "Star22", x: 151, y: 58, size: 1.5, wave: 2, lateMiddle: true, path: [0, 0, 36, 19, 56, 35] },
  { name: "Star11", x: 163, y: 10, size: 3, wave: 2, lateMiddle: true, path: [0, 0, 33.142, -15, 61, -22] },
  { name: "Star03", x: 81, y: 31.5, size: 4, wave: 2, path: [81.87, -7.287, 123.045, -18.5, 156.045, -24.5] },
  { name: "Star05", x: 150, y: 56, size: 2, wave: 2, path: [0, 0, 17, 25, 33, 67] },
  { name: "Star20", x: 38, y: 59, size: 1, wave: 2, path: [0, 0, -20.457, 23.259, -48, 45] },
  { name: "Star04", x: 13, y: 5, size: 3, wave: 2, path: [-4.147, 3.224, 14.026, -15.477, 31.199, -32.666] },
  { name: "Star19", x: 142, y: 5, size: 3, wave: 2, path: [0, 0, 32, -13, 59, -20] },
];

function particleClass(p: Particle): string {
  return [styles.particle, p.wave === 2 && styles.waveTwo, p.lateMiddle && styles.lateMiddle]
    .filter(Boolean)
    .join(" ");
}

function particleStyle(p: Particle): CSSProperties {
  const [x0, y0, x1, y1, x2, y2] = p.path;
  return {
    left: p.x,
    top: p.y,
    width: p.size,
    height: p.size,
    "--x0": `${x0}px`,
    "--y0": `${y0}px`,
    "--x1": `${x1}px`,
    "--y1": `${y1}px`,
    "--x2": `${x2}px`,
    "--y2": `${y2}px`,
  } as CSSProperties;
}
