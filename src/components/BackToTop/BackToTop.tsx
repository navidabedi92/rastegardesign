"use client";

import { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";

/** Show the button once the visitor is this many screens down the page */
const SHOW_AFTER_SCREENS = 2;

/**
 * Figma: Website / Back to top (1626:1651) — a round button with an up arrow.
 * Size=Medium (64) on tablet / desktop, Size=Small (48) on mobile; Hovered:
 * Neutral/600. Used on the case study (a long page).
 * Behaviour (8 Dec, see MOTION.md):
 *   - hidden until the visitor is 2 screens down; fades in / out;
 *   - stays fixed bottom-right all the way down, over the footer too (as in
 *     Figma, where it sits in the footer's bottom-right corner);
 *   - scrolls smoothly to the top (instantly with reduced motion), then moves
 *     keyboard focus to the page title.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * SHOW_AFTER_SCREENS);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    // Keyboard and screen reader users continue from the top of the page
    const title = document.querySelector<HTMLElement>("main h1");
    if (title) {
      if (!title.hasAttribute("tabindex")) title.setAttribute("tabindex", "-1");
      title.focus({ preventScroll: true });
    }
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ""}`}
      onClick={toTop}
      aria-label="Back to top"
      inert={!visible}
    >
      <img src="/icons/arrow-up-small.svg" alt="" width={28} height={28} className={styles.iconSmall} />
      <img src="/icons/arrow-up.svg" alt="" width={28} height={28} className={styles.iconMedium} />
    </button>
  );
}
