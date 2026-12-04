/**
 * Heading decorations ("Hero Section / Square rolls in") — motion data read from Figma.
 *
 * Every track below is copied from Figma's keyframes: `times` are fractions of the
 * Figma frame timeline (20s desktop, 10s tablet), `values` are px / degrees / opacity,
 * `ease` is the easing of each segment (one fewer than the keyframes).
 *
 * Figma's timelines end with a long pause only because of prototyping limits, so the
 * site loop ends when the last element is back at rest (`cycleMs`) and restarts at once.
 */

export type Ease = "linear" | "easeIn" | "easeOut" | "easeInOut" | "spring";

export type Track = {
  times: number[];
  values: number[];
  ease: Ease[];
};

/** One animated node. x / y / rotate / scale / opacity are separate Figma tracks. */
export type NodeMotion = Partial<Record<"x" | "y" | "rotate" | "scale" | "opacity", Track>>;

export type DecorationMotion = {
  /** Figma frame timeline length */
  figmaMs: number;
  /** Site loop length: when the last element is back at rest */
  cycleMs: number;
  glow: NodeMotion;
  grey: NodeMotion;
  ring: NodeMotion;
  lit: NodeMotion;
  stepping: NodeMotion;
  /** Lit grid cells: "col-row" → time the cell starts lighting up */
  cells: Record<string, number>;
  /** Cell light-up length, hold end and fade end (fractions of the Figma timeline) */
  cellRise: number;
  cellHoldEnd: number;
  cellFadeEnd: number;
};

const L = "linear" as const;
const lin = (n: number): Ease[] => Array.from({ length: n }, () => L);

/* Shared values (identical on desktop and tablet in Figma) */
const LIT_ROTATE = [0, 0, -11, -11, 90, 180, 270, 360, 450, 450, 0, 0];
const LIT_X = [0, 0, -2.5, -2.5, 8.75, 20, 30, 40, 50, 60, 70, 80, 90, 100, 100, 0, 0];
const LIT_Y = [0, 0, -3.2, 0, -3.2, 0, -3.2, 0, -3.2, 0, -3.2, 0, 0];
const STEP_ROTATE = [0, 0, 90, 180, 270, 360, 450, 459, 450, 450, 0, 0];
const STEP_ROTATE_EASE: Ease[] = [...lin(5), "easeOut", "easeOut", "easeInOut", ...lin(3)];
const STEP_X_EASE = (pairs: number): Ease[] => [
  ...lin(10),
  "easeOut",
  "easeOut",
  ...Array.from({ length: pairs }, () => ["easeInOut", L] as Ease[]).flat(),
  "easeIn",
  ...lin(3),
];

export const desktopMotion: DecorationMotion = {
  figmaMs: 20000,
  cycleMs: 10120,
  glow: {
    opacity: { times: [0, 0.3125, 0.35, 0.38, 0.4125, 1], values: [0, 0, 0.42, 0.42, 0, 0], ease: [L, "easeOut", L, "easeInOut", L] },
  },
  grey: {
    opacity: { times: [0, 0.325, 0.33, 0.4835, 0.506, 1], values: [0.26, 0.26, 0, 0, 0.26, 0.26], ease: [L, L, L, "easeInOut", L] },
  },
  ring: {
    opacity: { times: [0, 0.3149, 0.315, 0.3575, 1], values: [0, 0, 0.5, 0, 0], ease: [L, L, "easeOut", L] },
    scale: { times: [0, 0.315, 0.3575, 0.3624, 0.3625, 1], values: [1, 1, 2.1, 2.1, 1, 1], ease: [L, "easeOut", L, L, L] },
  },
  lit: {
    opacity: { times: [0, 0.31, 0.3275, 0.451, 0.471, 1], values: [0, 0, 1, 1, 0, 0], ease: [L, "easeOut", L, "easeIn", L] },
    rotate: {
      times: [0, 0.42, 0.428, 0.43, 0.442, 0.451, 0.4585, 0.465, 0.471, 0.4759, 0.476, 1],
      values: LIT_ROTATE,
      ease: [L, "easeOut", L, "easeIn", ...lin(7)],
    },
    scale: { times: [0, 0.31, 0.3375, 1], values: [0.6, 0.6, 1, 1], ease: [L, "spring", L] },
    x: {
      times: [0, 0.42, 0.428, 0.43, 0.436, 0.442, 0.4465, 0.451, 0.4545, 0.4585, 0.462, 0.465, 0.468, 0.471, 0.4759, 0.476, 1],
      values: LIT_X,
      ease: [L, "easeOut", L, "easeIn", ...lin(12)],
    },
    y: {
      times: [0, 0.43, 0.436, 0.442, 0.4465, 0.451, 0.4545, 0.4585, 0.462, 0.465, 0.468, 0.471, 1],
      values: LIT_Y,
      ease: [L, "easeIn", ...lin(10)],
    },
  },
  stepping: {
    opacity: { times: [0, 0.01, 0.025, 0.2885, 0.3025, 1], values: [0, 0, 1, 1, 0, 0], ease: [L, "easeOut", L, "easeInOut", L] },
    rotate: {
      times: [0, 0.01, 0.016, 0.0225, 0.03, 0.039, 0.051, 0.055, 0.062, 0.4249, 0.425, 1],
      values: STEP_ROTATE,
      ease: STEP_ROTATE_EASE,
    },
    x: {
      times: [
        0, 0.01, 0.013, 0.016, 0.0195, 0.0225, 0.0265, 0.03, 0.0345, 0.039, 0.045, 0.051, 0.055, 0.062, 0.072, 0.083,
        0.1265, 0.1375, 0.179, 0.19, 0.203, 0.212, 0.2355, 0.2445, 0.2685, 0.2775, 0.2875, 0.3025, 0.4249, 0.425, 1,
      ],
      values: [
        -38.5, -38.5, -34.65, -30.8, -26.95, -23.1, -19.25, -15.4, -11.55, -7.7, -3.85, 0, 1.2, 0, 0, 20, 20, 0, 0, 20,
        20, 40, 40, 60, 60, 80, 80, 92, 92, -38.5, -38.5,
      ],
      ease: STEP_X_EASE(7),
    },
    y: {
      times: [
        0, 0.01, 0.013, 0.016, 0.0195, 0.0225, 0.0265, 0.03, 0.0345, 0.039, 0.045, 0.051, 0.101, 0.112, 0.1555, 0.1665,
        0.2195, 0.2285, 0.252, 0.261, 0.2875, 0.3025, 0.4249, 0.425, 1,
      ],
      values: [0, 0, -1.4, 0, -1.4, 0, -1.4, 0, -1.4, 0, -1.4, 0, 0, -20, -20, -40, -40, -60, -60, -80, -80, -89, -89, 0, 0],
      ease: STEP_X_EASE(4),
    },
  },
  cells: {
    "0-4": 0.046,
    "1-4": 0.078,
    "1-3": 0.107,
    "0-3": 0.1325,
    "0-2": 0.1615,
    "1-2": 0.185,
    "2-2": 0.207,
    "2-1": 0.2235,
    "3-1": 0.2395,
    "3-0": 0.256,
    "4-0": 0.2725,
  },
  cellRise: 0.015,
  cellHoldEnd: 0.385,
  cellFadeEnd: 0.405,
};

export const tabletMotion: DecorationMotion = {
  figmaMs: 10000,
  cycleMs: 9320,
  glow: {
    opacity: { times: [0, 0.545, 0.62, 0.68, 0.745, 1], values: [0, 0, 0.42, 0.42, 0, 0], ease: [L, "easeOut", L, "easeInOut", L] },
  },
  grey: {
    opacity: { times: [0, 0.57, 0.58, 0.887, 0.932, 1], values: [0.26, 0.26, 0, 0, 0.26, 0.26], ease: [L, L, L, "easeInOut", L] },
  },
  ring: {
    opacity: { times: [0, 0.5499, 0.55, 0.635, 1], values: [0, 0, 0.5, 0, 0], ease: [L, L, "easeOut", L] },
    scale: { times: [0, 0.55, 0.635, 0.6449, 0.645, 1], values: [1, 1, 2.1, 2.1, 1, 1], ease: [L, "easeOut", L, L, L] },
  },
  lit: {
    opacity: { times: [0, 0.54, 0.575, 0.822, 0.862, 1], values: [0, 0, 1, 1, 0, 0], ease: [L, "easeOut", L, "easeIn", L] },
    rotate: {
      times: [0, 0.76, 0.776, 0.78, 0.804, 0.822, 0.837, 0.85, 0.862, 0.8719, 0.872, 1],
      values: LIT_ROTATE,
      ease: [L, "easeOut", L, "easeIn", ...lin(7)],
    },
    scale: { times: [0, 0.54, 0.595, 1], values: [0.6, 0.6, 1, 1], ease: [L, "spring", L] },
    x: {
      times: [0, 0.76, 0.776, 0.78, 0.792, 0.804, 0.813, 0.822, 0.829, 0.837, 0.844, 0.85, 0.856, 0.862, 0.8719, 0.872, 1],
      values: LIT_X,
      ease: [L, "easeOut", L, "easeIn", ...lin(12)],
    },
    y: {
      times: [0, 0.78, 0.792, 0.804, 0.813, 0.822, 0.829, 0.837, 0.844, 0.85, 0.856, 0.862, 1],
      values: LIT_Y,
      ease: [L, "easeIn", ...lin(10)],
    },
  },
  stepping: {
    opacity: { times: [0, 0.02, 0.05, 0.497, 0.525, 1], values: [0, 0, 1, 1, 0, 0], ease: [L, "easeOut", L, "easeInOut", L] },
    rotate: {
      times: [0, 0.02, 0.032, 0.045, 0.06, 0.078, 0.102, 0.11, 0.124, 0.7699, 0.77, 1],
      values: STEP_ROTATE,
      ease: STEP_ROTATE_EASE,
    },
    x: {
      times: [
        0, 0.02, 0.026, 0.032, 0.039, 0.045, 0.053, 0.06, 0.069, 0.078, 0.09, 0.102, 0.11, 0.124, 0.144, 0.166, 0.253,
        0.275, 0.358, 0.376, 0.391, 0.409, 0.457, 0.475, 0.495, 0.525, 0.7699, 0.77, 1,
      ],
      values: [
        -31.57, -31.57, -28.413, -25.256, -22.099, -18.942, -15.785, -12.628, -9.471, -6.314, -3.157, 0, 0.984, 0, 0, 18,
        18, 0, 0, 18, 18, 36, 36, 54, 54, 63.84, 63.84, -31.57, -31.57,
      ],
      ease: STEP_X_EASE(6),
    },
    y: {
      times: [
        0, 0.02, 0.026, 0.032, 0.039, 0.045, 0.053, 0.06, 0.069, 0.078, 0.09, 0.102, 0.202, 0.224, 0.311, 0.333, 0.424,
        0.442, 0.495, 0.525, 0.7699, 0.77, 1,
      ],
      values: [0, 0, -1.148, 0, -1.148, 0, -1.148, 0, -1.148, 0, -1.148, 0, 0, -18, -18, -36, -36, -54, -54, -61.38, -61.38, 0, 0],
      ease: STEP_X_EASE(3),
    },
  },
  cells: {
    "0-3": 0.092,
    "1-3": 0.156,
    "1-2": 0.214,
    "0-2": 0.265,
    "0-1": 0.323,
    "1-1": 0.366,
    "2-1": 0.399,
    "2-0": 0.432,
    "3-0": 0.465,
  },
  cellRise: 0.03,
  cellHoldEnd: 0.69,
  cellFadeEnd: 0.73,
};

/* ── Turning tracks into Web Animations keyframes ──────────── */

/** Figma's spring on the lit square's scale, sampled into a CSS linear() easing */
function springEasing(): string {
  const f = (t: number) => 1 - Math.exp(-t * 7.591) * (Math.cos(t * 7.7443) + 0.9802 * Math.sin(t * 7.7443));
  const points = Array.from({ length: 41 }, (_, i) => +f(i / 40).toFixed(4));
  points[40] = 1;
  return `linear(${points.join(", ")})`;
}

const EASINGS: Record<Ease, string> = {
  linear: "linear",
  easeIn: "cubic-bezier(0.42, 0, 1, 1)",
  easeOut: "cubic-bezier(0, 0, 0.58, 1)",
  easeInOut: "cubic-bezier(0.42, 0, 0.58, 1)",
  spring: "",
};

function easing(e: Ease): string {
  if (e === "spring") {
    // linear() needs Safari 17.2+ / Chrome 113+ / Firefox 112+; older browsers get a
    // close cubic-bezier with a small overshoot instead of failing.
    EASINGS.spring ||= CSS.supports("transition-timing-function", "linear(0, 1)")
      ? springEasing()
      : "cubic-bezier(0.34, 1.4, 0.64, 1)";
  }
  return EASINGS[e];
}

const PROPERTY: Record<keyof NodeMotion, (v: number) => Keyframe> = {
  x: (v) => ({ transform: `translateX(${v}px)` }),
  y: (v) => ({ transform: `translateY(${v}px)` }),
  rotate: (v) => ({ transform: `rotate(${v}deg)` }),
  scale: (v) => ({ transform: `scale(${v})` }),
  opacity: (v) => ({ opacity: v }),
};

/** Keyframes for one track, cut to the site loop (`cycleMs`) */
export function trackKeyframes(prop: keyof NodeMotion, track: Track, motion: DecorationMotion): Keyframe[] {
  const frames: Keyframe[] = [];
  track.times.forEach((t, i) => {
    const ms = t * motion.figmaMs;
    if (ms > motion.cycleMs + 0.5) return;
    frames.push({
      ...PROPERTY[prop](track.values[i]),
      offset: Math.min(ms / motion.cycleMs, 1),
      easing: easing(track.ease[i] ?? "linear"),
    });
  });
  const last = frames[frames.length - 1];
  if ((last.offset as number) < 1) {
    frames.push({ ...last, offset: 1, easing: "linear" });
  }
  return frames;
}

/** Opacity keyframes for one lit grid cell */
export function cellTrack(start: number, motion: DecorationMotion): Track {
  return {
    times: [0, start, start + motion.cellRise, motion.cellHoldEnd, motion.cellFadeEnd, 1],
    values: [0.26, 0.26, 0.62, 0.62, 0.26, 0.26],
    ease: [L, "easeOut", L, "easeInOut", L],
  };
}
