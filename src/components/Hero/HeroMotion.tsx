"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  cellTrack,
  desktopMotion,
  tabletMotion,
  trackKeyframes,
  type DecorationMotion,
  type NodeMotion,
} from "./heroDecorationMotion";

type Props = {
  className: string;
  ariaLabel: string;
  children: ReactNode;
};

/** Breakpoints measured on the page width, as in the CSS (`@container page`). */
const TABLET_MIN = 834;
const DESKTOP_MIN = 1440;


const TRANSFORM_LAYERS = ["x", "y", "rotate", "scale"] as const;

/**
 * Figma: Hero Section — runs the hero's looping motion.
 *
 * - The entrance and the Contact Button loop are plain CSS animations; they start
 *   whenever the hero is rendered, so every visit to Home starts from the beginning.
 * - The heading decorations loop with the Web Animations API, from Figma's keyframes.
 * - Loops pause while the hero is off screen or the tab is hidden.
 * - Coming back with the browser's Back button (page restored from cache) rebuilds
 *   the hero, so everything starts from the beginning again.
 */
export default function HeroMotion({ className, ariaLabel, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setGeneration((g) => g + 1);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    return startHeroLoops(root);
  }, [generation]);

  return (
    <section key={generation} ref={ref} className={className} aria-label={ariaLabel}>
      {children}
    </section>
  );
}

function startHeroLoops(root: HTMLElement): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animations: Animation[] = [];
  let mode: "desktop" | "tablet" | "none" = "none";
  let onScreen = true;

  const currentMode = (): typeof mode => {
    if (reducedMotion.matches) return "none";
    const width = document.body.clientWidth;
    if (width >= DESKTOP_MIN) return "desktop";
    if (width >= TABLET_MIN) return "tablet";
    return "none"; // decorations are not shown on mobile
  };

  const paused = () => !onScreen || document.hidden;

  const applyPause = () => {
    // CSS loops (Contact Button) read this attribute
    if (paused()) root.setAttribute("data-motion-paused", "");
    else root.removeAttribute("data-motion-paused");
    animations.forEach((a) => (paused() ? a.pause() : a.play()));
  };

  const build = (firstRun: boolean) => {
    animations.forEach((a) => a.cancel());
    animations = [];
    mode = currentMode();
    if (mode === "none") return;
    const motion = mode === "desktop" ? desktopMotion : tabletMotion;
    const delay = firstRun ? loopDelay(root) : 0;
    animations = createDecorationAnimations(root, motion, delay);
    applyPause();
  };

  build(true);

  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    applyPause();
  });
  visibility.observe(root);

  const onVisibilityChange = () => applyPause();
  const onResize = () => {
    if (currentMode() !== mode) build(false);
  };
  const onMotionPreference = () => build(false);

  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("resize", onResize);
  reducedMotion.addEventListener("change", onMotionPreference);

  return () => {
    animations.forEach((a) => a.cancel());
    visibility.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("resize", onResize);
    reducedMotion.removeEventListener("change", onMotionPreference);
  };
}

/**
 * Time left until the hero entrance is complete (the decoration loop starts then),
 * read from the last CSS entrance animations ([data-entrance-last]), since the page
 * may have rendered a little before this script ran. If they are over, start now.
 */
function loopDelay(root: HTMLElement): number {
  let remaining = 0;
  root.querySelectorAll("[data-entrance-last]").forEach((el) => {
    for (const a of el.getAnimations()) {
      const end = Number(a.effect?.getComputedTiming().endTime ?? 0);
      remaining = Math.max(remaining, end - Number(a.currentTime ?? 0));
    }
  });
  return remaining;
}

function createDecorationAnimations(root: HTMLElement, motion: DecorationMotion, delay: number): Animation[] {
  const timing: KeyframeAnimationOptions = {
    duration: motion.cycleMs,
    iterations: Infinity,
    delay,
    fill: "backwards",
  };
  const result: Animation[] = [];

  const animateNode = (name: string, node: NodeMotion) => {
    // Each transform track has its own layer element: x › y › rotate › scale (+ opacity)
    for (const prop of [...TRANSFORM_LAYERS, "opacity"] as const) {
      const track = node[prop];
      if (!track) continue;
      const layer = prop === "opacity" ? "scale" : prop;
      const el = root.querySelector<HTMLElement>(`[data-motion="${name}"][data-layer="${layer}"]`);
      if (el) result.push(el.animate(trackKeyframes(prop, track, motion), timing));
    }
  };

  animateNode("glow", motion.glow);
  animateNode("grey", motion.grey);
  animateNode("ring", motion.ring);
  animateNode("lit", motion.lit);
  animateNode("stepping", motion.stepping);

  for (const [cell, start] of Object.entries(motion.cells)) {
    const el = root.querySelector<HTMLElement>(`[data-cell="${cell}"]`);
    if (el) result.push(el.animate(trackKeyframes("opacity", cellTrack(start, motion), motion), timing));
  }

  return result;
}
