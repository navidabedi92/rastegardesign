"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Gentle entrance on scroll (MOTION.md › sections below the hero, and the footer).
 * Lives in the layout and re-runs for every page.
 *
 * Every element marked [data-reveal] starts hidden (globals.css, only once the
 * pre-paint flag on <html> is set and motion is allowed) and gets
 * [data-revealed] when it scrolls into view: it then rises 24px into place
 * while fading in, like the reference video (motion2.mp4).
 *
 * Elements that come into view together enter one after another, 80ms apart
 * (top to bottom, then left to right, then page order), up to 480ms after the first.
 * [data-reveal-step="300"]: this element waits 300ms after the previous one
 * instead (only when they enter together; alone it starts at once).
 * [data-reveal-start="500"]: when this element is the first of its batch, it
 * starts 500ms late (the case study hero, which follows the navbar entrance).
 * [data-reveal-group="name"]: elements with the same group enter as one unit:
 * all at once, as soon as any of them comes into view.
 * Anything already above the screen (e.g. arriving via #about) is shown at once,
 * without an animation. Each element enters once per visit of the page; on a
 * page change the footer (shared by all pages) is reset so it enters again.
 */
const STAGGER_MS = 80;
const MAX_DELAY_MS = 480;

function byPosition(a: HTMLElement, b: HTMLElement): number {
  const ra = a.getBoundingClientRect();
  const rb = b.getBoundingClientRect();
  return (
    Math.round(ra.top - rb.top) ||
    Math.round(ra.left - rb.left) ||
    (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)
  );
}

function show(elements: HTMLElement[], animate: boolean) {
  let delay = -1; // ms of the previous element in this batch
  let base = 0; // ms of the first one ([data-reveal-start])
  const groupDelay = new Map<string, number>();
  elements.sort(byPosition).forEach((el) => {
    // Not hidden at this size (e.g. [data-reveal="mobile"] on desktop): nothing
    // to animate, so it takes no place in the sequence.
    if (animate && getComputedStyle(el).opacity === "1") {
      el.setAttribute("data-revealed", "");
      return;
    }
    if (animate) {
      const group = el.dataset.revealGroup;
      let ms: number;
      if (group && groupDelay.has(group)) ms = groupDelay.get(group)!;
      else {
        const step = Number(el.dataset.revealStep ?? STAGGER_MS);
        if (delay < 0) {
          base = Number(el.dataset.revealStart ?? 0);
          ms = base;
        } else ms = Math.min(delay + step, base + MAX_DELAY_MS);
        delay = ms;
        if (group) groupDelay.set(group, ms);
      }
      el.style.setProperty("--reveal-delay", `${ms}ms`);
    } else {
      el.style.transition = "none";
    }
    el.setAttribute("data-revealed", "");
  });
}

export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // New page: parts shared by all pages (the footer) enter again too
    document.querySelectorAll<HTMLElement>("[data-reveal][data-revealed]").forEach((el) => {
      el.removeAttribute("data-revealed");
      el.style.removeProperty("transition");
      el.style.removeProperty("--reveal-delay");
    });

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    if (!elements.length) return;
    if (!("IntersectionObserver" in window)) {
      show(elements, false);
      return;
    }

    const groupMembers = (el: HTMLElement) => {
      const group = el.dataset.revealGroup;
      return group ? elements.filter((m) => m.dataset.revealGroup === group) : [el];
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = new Set<HTMLElement>();
        const passed = new Set<HTMLElement>();
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-revealed")) continue;
          if (entry.isIntersecting) groupMembers(el).forEach((m) => entering.add(m));
          else if (entry.boundingClientRect.bottom < 0) passed.add(el);
        }
        entering.forEach((el) => passed.delete(el));
        for (const el of [...entering, ...passed]) observer.unobserve(el);
        if (passed.size) show([...passed], false);
        if (entering.size) show([...entering], true);
      },
      // starts once the element is 8% of the screen into view
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
