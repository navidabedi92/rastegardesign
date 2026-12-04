"use client";

import { useEffect, useRef } from "react";
import styles from "./ContactButton.module.css";

/**
 * The Contact Button pill, plus its hover sweep: a soft cool-white light that
 * passes once, left to right, through the pill's gradient (behind the label).
 * Starts when a mouse/pen enters the button or the keyboard focuses it; a pass
 * always finishes (leaving early doesn't cut it) and a new one can start only
 * after it. Touch: none. Reduced motion: none (CSS).
 */
export default function ContactPill({ label }: { label: string }) {
  const pill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = pill.current;
    const link = el?.closest("a");
    if (!el || !link) return;

    const sweep = () => {
      if (el.hasAttribute("data-sweeping")) return;
      el.setAttribute("data-sweeping", "");
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") sweep();
    };
    const onFocus = () => {
      if (link.matches(":focus-visible")) sweep();
    };
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName.includes("contactSweep")) el.removeAttribute("data-sweeping");
    };

    link.addEventListener("pointerenter", onEnter);
    link.addEventListener("focus", onFocus);
    el.addEventListener("animationend", onEnd);
    return () => {
      link.removeEventListener("pointerenter", onEnter);
      link.removeEventListener("focus", onFocus);
      el.removeEventListener("animationend", onEnd);
    };
  }, []);

  return (
    <span ref={pill} className={styles.pill}>
      {label}
    </span>
  );
}
