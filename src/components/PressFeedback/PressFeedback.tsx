"use client";

import { useEffect } from "react";

/** Wait this long before showing the press, so starting a scroll doesn't flash it */
const SHOW_DELAY_MS = 100;
/** After the finger lifts, keep the press visible this long so a quick tap is seen */
const HOLD_MS = 180;

const PRESSABLE = "a[href], button, [role='button']";

/**
 * Press states for touch (8 Dec): phones and tablets have no hover, so while a
 * finger presses a link or button it gets [data-pressed], and each component
 * shows its desktop hover look for it (".x:hover" → ".x[data-pressed]").
 *   - shown 100ms after the finger lands (the press "settles"), or at once on a
 *     quick tap; kept 180ms after lifting so the tap is visible;
 *   - cancelled when the touch turns into a scroll (pointercancel);
 *   - mouse is ignored: it has real hover.
 * One listener for the whole page (mounted in the root layout).
 */
export default function PressFeedback() {
  useEffect(() => {
    let el: HTMLElement | null = null;
    let showTimer = 0;
    let hideTimer = 0;

    const clear = () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
      el?.removeAttribute("data-pressed");
      el = null;
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !e.isPrimary) return;
      clear();
      const target = (e.target as Element | null)?.closest<HTMLElement>(PRESSABLE);
      if (!target) return;
      el = target;
      showTimer = window.setTimeout(() => el?.setAttribute("data-pressed", ""), SHOW_DELAY_MS);
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !el) return;
      window.clearTimeout(showTimer);
      const pressed = el;
      pressed.setAttribute("data-pressed", "");
      hideTimer = window.setTimeout(() => {
        pressed.removeAttribute("data-pressed");
        if (el === pressed) el = null;
      }, HOLD_MS);
    };

    const onCancel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clear();
    };

    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointercancel", onCancel, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onCancel);
      clear();
    };
  }, []);

  return null;
}
