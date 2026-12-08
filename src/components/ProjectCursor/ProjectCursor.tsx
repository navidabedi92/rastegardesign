"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProjectCursor.module.css";

type Variant = "view" | "soon";

/**
 * Figma: Project Hover2 — the cursor over a project card (mouse only).
 * Status=Available ("View →") on cards with a case study, Status=Coming Soon
 * on the others; cards say which via [data-cursor="view" | "soon"].
 *
 * The real cursor stays (hand on Moneyx, arrow on the others); the pill sits
 * next to it (20px right and down) and follows it with a light easing. It fades
 * and scales in on entering a card and disappears at once on leaving. The card under
 * the pointer is checked on every move and scroll, so it stays right while the
 * stacked cards slide under a still mouse.
 * Touch (8 Dec): the same pill on press, as the card's press state — placed
 * centred above the finger (so the finger doesn't hide it), shown 100ms after
 * the finger lands or at once on a quick tap, gone if the touch turns into a
 * scroll. "Coming soon" stays 1.2s after lifting, then goes; "View" stays while
 * the case study opens.
 * Reduced motion: no easing or scaling, it just follows.
 */
const FOLLOW = 0.35; // share of the remaining distance per frame (~60fps)
const TOUCH_SHOW_DELAY_MS = 100; // as PressFeedback: no flash when a scroll starts
const TOUCH_HOLD_MS = { view: 1500, soon: 1200 }; // after the finger lifts

export default function ProjectCursor({ labels }: { labels: Record<Variant, string> }) {
  const pill = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<Variant | null>(null);
  const [shown, setShown] = useState<Variant>("view");
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const el = pill.current;
    if (!el) return;

    let target = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };
    let hasPointer = false;
    let frame = 0;
    let current: Variant | null = null;

    const place = () => el.style.setProperty("transform", `translate3d(${pos.x}px, ${pos.y}px, 0)`);

    const tick = () => {
      frame = 0;
      const follow = reducedMotion.matches ? 1 : FOLLOW;
      pos = { x: pos.x + (target.x - pos.x) * follow, y: pos.y + (target.y - pos.y) * follow };
      if (Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1) pos = { ...target };
      place();
      if (pos.x !== target.x || pos.y !== target.y) frame = requestAnimationFrame(tick);
    };

    const check = () => {
      if (!hasPointer) return;
      const card = document.elementFromPoint(target.x, target.y)?.closest<HTMLElement>("[data-cursor]");
      const next = (card?.dataset.cursor as Variant | undefined) ?? null;
      if (next === current) return;
      // Entering from outside: start right at the pointer (no glide in)
      if (!current && next) {
        pos = { ...target };
        place();
      }
      current = next;
      setVariant(next);
      if (next) setShown(next);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setTouch(false);
      hasPointer = true;
      target = { x: e.clientX, y: e.clientY };
      check();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeaveWindow = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      hasPointer = false;
      current = null;
      setVariant(null);
    };

    const enable = () => {
      if (!finePointer.matches) return disable();
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", check, { passive: true });
      document.addEventListener("mouseout", onLeaveWindow);
    };
    const disable = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", check);
      document.removeEventListener("mouseout", onLeaveWindow);
      hasPointer = false;
      current = null;
      setVariant(null);
    };

    // ── Touch: the pill as the card's press state ──
    let touchCard: HTMLElement | null = null;
    let touchShowing = false;
    let showTimer = 0;
    let hideTimer = 0;

    const showTouch = (v: Variant) => {
      touchShowing = true;
      setTouch(true);
      setShown(v);
      setVariant(v);
    };
    const hideTouch = () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      touchCard = null;
      if (!touchShowing) return;
      touchShowing = false;
      setVariant(null);
    };
    const onTouchDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !e.isPrimary) return;
      hideTouch();
      const card = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (!card) return;
      touchCard = card;
      setTouch(true); // touch placement first, while hidden: the pill grows in place
      pos = target = { x: e.clientX, y: e.clientY };
      place();
      const v = card.dataset.cursor as Variant;
      showTimer = window.setTimeout(() => showTouch(v), TOUCH_SHOW_DELAY_MS);
    };
    const onTouchUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !touchCard) return;
      window.clearTimeout(showTimer);
      const v = touchCard.dataset.cursor as Variant;
      touchCard = null;
      showTouch(v);
      hideTimer = window.setTimeout(hideTouch, TOUCH_HOLD_MS[v]);
    };
    const onTouchCancel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") hideTouch();
    };
    const onTouchScroll = () => {
      if (touchShowing && !touchCard) hideTouch();
    };

    enable();
    finePointer.addEventListener("change", enable);
    document.addEventListener("pointerdown", onTouchDown, { passive: true });
    document.addEventListener("pointerup", onTouchUp, { passive: true });
    document.addEventListener("pointercancel", onTouchCancel, { passive: true });
    window.addEventListener("scroll", onTouchScroll, { passive: true });
    return () => {
      finePointer.removeEventListener("change", enable);
      document.removeEventListener("pointerdown", onTouchDown);
      document.removeEventListener("pointerup", onTouchUp);
      document.removeEventListener("pointercancel", onTouchCancel);
      window.removeEventListener("scroll", onTouchScroll);
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      disable();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={pill} className={`${styles.cursor} ${touch ? styles.isTouch : ""}`} aria-hidden="true">
      <div className={`${styles.pill} ${variant ? styles.isVisible : ""}`}>
        <span className={styles.label}>{labels[shown]}</span>
        {shown === "view" && (
          // Pill Icon (Figma): arrow, 12×12
          <svg className={styles.icon} width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M9.87109 6.13721L2.37109 6.13721" />
            <path d="M6.85156 9.14901L9.87656 6.13701L6.85156 3.12451" />
          </svg>
        )}
      </div>
    </div>
  );
}
