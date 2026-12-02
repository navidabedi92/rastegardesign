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
  items: { name: string; height: PerSize }[];
};

/** Height of the masked background layer, anchored to the bottom of the footer section (px) */
export const footerBackgroundHeight: PerSize = { d: 820.72, t: 495.23, m: 525.09 };

export const footerColumns: FooterColumn[] = [
  {
    id: "c01",
    top: { d: -315.18, t: -190.19, m: -201.65 },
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
    items: [
      { name: "footer-ui-03", height: { d: 529, t: 306.38, m: 306.38 } },
      { name: "footer-ui-04", height: { d: 631, t: 365.45, m: 365.45 } },
      { name: "footer-ui-03", height: { d: 529, t: 306.38, m: 306.38 } },
    ],
  },
  {
    id: "c03",
    top: { d: -132.11, t: -79.72, m: -84.52 },
    items: [
      { name: "footer-ui-05", height: { d: 632, t: 366.03, m: 366.03 } },
      { name: "footer-ui-06", height: { d: 838, t: 485.34, m: 485.34 } },
      { name: "footer-ui-07", height: { d: 632, t: 366.03, m: 366.03 } },
    ],
  },
];
