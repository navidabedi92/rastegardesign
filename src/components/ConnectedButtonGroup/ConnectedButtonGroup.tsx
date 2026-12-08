"use client";

import styles from "./ConnectedButtonGroup.module.css";

export type ConnectedOption<T extends string> = { value: T; label: string };

/**
 * Figma: Connected Button Group (3255:3901), built from "Building blocks"
 * (3255:3778) — two joined segments, each as wide as its label, 2 apart.
 * The selected one is a white pill; the other is Neutral/700 with its inner
 * corners at 4. Hover and selection animate (see the CSS / MOTION.md).
 * A toggle: two buttons, `aria-pressed` marks the selected one.
 */
export default function ConnectedButtonGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: [ConnectedOption<T>, ConnectedOption<T>];
  value: T;
  onChange: (value: T) => void;
  /** What the toggle switches, for screen readers (e.g. "Show the form") */
  label: string;
}) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      {options.map((option, i) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            className={`${styles.segment} ${i === 0 ? styles.first : styles.second} ${selected ? styles.selected : ""}`}
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
