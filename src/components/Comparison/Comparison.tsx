"use client";

import { useId, useState } from "react";
import ConnectedButtonGroup from "@/components/ConnectedButtonGroup/ConnectedButtonGroup";
import ResponsiveImage from "@/components/ResponsiveImage";
import type { Comparison as ComparisonData } from "@/content/projects";
import styles from "./Comparison.module.css";

type State = "before" | "after";

/**
 * Figma: Moneyx Forms / Tables / Dashboard Comparison (2073:2752, 2097:2743,
 * 2106:2571) — one component for all three: a card with a heading, a
 * Before / After toggle (Connected Button Group) and the image in a window.
 * State=Before first. Size=Large / Medium / Small = desktop / tablet / mobile.
 * Before: the image is taller than the window and scrolls inside it (wheel,
 * trackpad, touch, keyboard); at its end the page carries on scrolling.
 * After: the image fits the window exactly.
 * Both states sit in the same spot; the hidden one stays laid out (invisible),
 * so its image loads with the page area. Switching crossfades the image and
 * the heading (see the CSS / MOTION.md).
 */
export default function Comparison({ comparison }: { comparison: ComparisonData }) {
  const [state, setState] = useState<State>("before");
  const id = useId();

  return (
    <figure className={styles.card} aria-labelledby={`${id}-heading`}>
      <div className={styles.content}>
        <div className={styles.header}>
          {/* Section Heading: the long text on tablet / desktop, the short one on mobile */}
          {/* A caption, not a page heading: on the page it sits above the
              section's own heading (the narrative row that follows) */}
          <p className={styles.heading} id={`${id}-heading`} aria-live="polite">
            {/* For screen readers (and the card's name): the current heading only */}
            <span className="visually-hidden">{comparison[state].heading}</span>
            {/* On screen: both headings in one spot, crossfading */}
            <span className={styles.headingStack} aria-hidden="true">
              {(["before", "after"] as const).map((s) => (
                <span key={s} className={`${styles.headingText} ${s === state ? "" : styles.inactive}`}>
                  <span className={styles.long}>{comparison[s].heading}</span>
                  <span className={styles.short}>{comparison[s].shortHeading}</span>
                </span>
              ))}
            </span>
          </p>
          <ConnectedButtonGroup
            options={[
              { value: "before", label: "Before" },
              { value: "after", label: "After" },
            ]}
            value={state}
            onChange={setState}
            label={`${comparison.name}: before or after the redesign`}
          />
        </div>

        <div className={styles.stack}>
          {(["before", "after"] as const).map((s) => {
            const active = s === state;
            const scrolls = s === "before";
            return (
              <div
                key={s}
                className={`${styles.window} ${scrolls ? styles.scrolls : ""} ${active ? "" : styles.inactive}`}
                inert={!active}
                aria-hidden={!active || undefined}
                // A scrolling window can be focused, so it also scrolls with the keyboard
                {...(scrolls ? { tabIndex: active ? 0 : -1, role: "region", "aria-labelledby": `${id}-heading` } : {})}
              >
                <ResponsiveImage
                  name={comparison[s].image}
                  dir="components"
                  alt={comparison[s].imageAlt}
                  className={styles.image}
                />
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
