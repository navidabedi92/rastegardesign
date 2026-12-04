"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Work Section — stacked cards on scroll (tablet and desktop; MOTION.md › Work).
 *
 * Each card ([data-stack-slot]) is sticky (WorkSection.module.css). It holds
 * still while you scroll, then the next card slides up over it, and the
 * outgoing card ([data-stack-layer]) leans back. This component only works out
 * two numbers per card and leaves the look to CSS:
 *   --stack-top  where the card holds: centred on screen, never under the navbar
 *                and never cut off at the bottom; a card taller than the screen
 *                holds once its bottom edge has come into view.
 *   --stack-p    0 → 1 while the next card comes over it: from the moment the
 *                next card shows at the screen bottom (or touches the card's
 *                bottom edge, if that comes first) until it sits fully on top
 *                (eased in and out). CSS turns it into the recede: lean
 *                clockwise, shrink to 40%, dim.
 * Off on mobile (cards just enter gently there) and with reduced motion.
 */
const MOBILE_MAX = 833.98;
const EDGE = 24; // breathing room under the navbar / above the screen bottom

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function WorkStack({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-slot]"));
    const layers = slots.map((slot) => slot.querySelector<HTMLElement>("[data-stack-layer]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let tops: number[] = [];
    let heights: number[] = [];
    let screen = 0;
    let frame = 0;
    let enabled = false;

    const measure = () => {
      screen = window.innerHeight;
      const navbar = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      heights = slots.map((slot) => slot.offsetHeight);
      tops = heights.map((h) => Math.round(Math.min(Math.max(navbar + EDGE, (screen - h) / 2), screen - h - EDGE)));
      slots.forEach((slot, i) => slot.style.setProperty("--stack-top", `${tops[i]}px`));
    };

    const update = () => {
      frame = 0;
      for (let i = 0; i < slots.length - 1; i++) {
        const nextTop = slots[i + 1].getBoundingClientRect().top;
        const start = Math.min(screen, tops[i] + heights[i]);
        const progress = clamp01((start - nextTop) / Math.max(1, start - tops[i + 1]));
        layers[i]?.style.setProperty("--stack-p", smooth(progress).toFixed(4));
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const reset = () => {
      slots.forEach((slot) => slot.style.removeProperty("--stack-top"));
      layers.forEach((layer) => layer?.style.removeProperty("--stack-p"));
    };

    const sync = () => {
      const want = !reducedMotion.matches && document.body.clientWidth > MOBILE_MAX;
      if (want) {
        measure();
        update();
        if (!enabled) window.addEventListener("scroll", onScroll, { passive: true });
      } else if (enabled) {
        window.removeEventListener("scroll", onScroll);
        reset();
      }
      enabled = want;
    };

    sync();
    const resize = new ResizeObserver(sync);
    resize.observe(root);
    window.addEventListener("resize", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      resize.disconnect();
      window.removeEventListener("resize", sync);
      reducedMotion.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
