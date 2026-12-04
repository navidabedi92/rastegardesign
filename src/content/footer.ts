/**
 * Footer content and the layout of its Animated Background (Figma: Footer Section).
 * Geometry is per Figma frame: d = desktop, t = tablet, m = mobile.
 */

export const footerCopy = {
  headingLine1: "Got an idea?",
  headingLine2: "Share with me",
  sayHello: "SAY HELLO",
  // The line break after "product" is shown on tablet and desktop only (as in Figma).
  contactCopyStart: "Ready for a design adventure, or need product",
  contactCopyEnd: "design advice? Ping me for collaboration",
  contactButton: "Contact Me",
};

type PerSize = { d: number; t: number; m: number };

export type FooterColumn = {
  id: string;
  /** Column top, relative to the top of the masked background layer (px) */
  top: PerSize;
  /** Figma motion: which way the column drifts */
  direction: "up" | "down";
  /** One set of shots; the column repeats it endlessly */
  items: { name: string; height: PerSize }[];
};

/**
 * Figma motion (Animated Background, C01–C03): the columns drift at a constant
 * speed, linear. Figma: desktop 200px per 2s, tablet and mobile 115.83px per 2s;
 * the site runs at half that (Zahra, Dec 2026: calmer behind the footer content),
 * same ratio between sizes. In px/s. Figma then holds and jumps back to the start
 * (a prototype limit); the site keeps the columns flowing seamlessly instead.
 */
export const footerScrollSpeed: PerSize = { d: 50, t: 29, m: 29 };

/** Space between two shots in a column (px), as in Figma */
export const footerShotGap: PerSize = { d: 48, t: 27.8, m: 27.8 };

/** Height of the masked background layer, anchored to the bottom of the footer section (px) */
export const footerBackgroundHeight: PerSize = { d: 820.72, t: 495.23, m: 525.09 };

export const footerColumns: FooterColumn[] = [
  {
    id: "c01",
    top: { d: -315.18, t: -190.19, m: -201.65 },
    direction: "up",
    items: [
      { name: "footer-ui-01", height: { d: 494, t: 286.11, m: 286.11 } },
      { name: "footer-ui-02", height: { d: 657, t: 380.51, m: 380.51 } },
      { name: "footer-ui-01", height: { d: 494, t: 286.11, m: 286.11 } },
      { name: "footer-ui-01", height: { d: 494, t: 286.11, m: 286.11 } },
    ],
  },
  {
    id: "c02",
    top: { d: -970.51, t: -585.62, m: -620.92 },
    direction: "down",
    items: [
      { name: "footer-ui-03", height: { d: 529, t: 306.38, m: 306.38 } },
      { name: "footer-ui-04", height: { d: 631, t: 365.45, m: 365.45 } },
      { name: "footer-ui-03", height: { d: 529, t: 306.38, m: 306.38 } },
    ],
  },
  {
    id: "c03",
    top: { d: -132.11, t: -79.72, m: -84.52 },
    direction: "up",
    items: [
      { name: "footer-ui-05", height: { d: 632, t: 366.03, m: 366.03 } },
      { name: "footer-ui-06", height: { d: 838, t: 485.34, m: 485.34 } },
      { name: "footer-ui-07", height: { d: 632, t: 366.03, m: 366.03 } },
    ],
  },
];
