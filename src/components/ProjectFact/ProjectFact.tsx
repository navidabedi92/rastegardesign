import type { ReactNode } from "react";
import styles from "./ProjectFact.module.css";

/**
 * Figma: Website / Project fact (1626:641) — a title and a content slot.
 * "Shared title property and editable rich-content slot. Used for role,
 * deliverables, team and year."
 * Renders a term/description pair, so use it inside a <dl>.
 * Pass `lines` for the usual case (each line starts on a new line, as in
 * Figma), or `children` for other content.
 */
export default function ProjectFact({
  title,
  lines,
  children,
  className,
  ...rest
}: {
  title: string;
  lines?: string[];
  children?: ReactNode;
  className?: string;
  /** e.g. "" for the gentle entrance on scroll (RevealOnScroll) */
  "data-reveal"?: string;
}) {
  return (
    <div className={className ? `${styles.fact} ${className}` : styles.fact} {...rest}>
      <dt className={styles.title}>{title}</dt>
      <dd className={styles.content}>
        {lines && (
          // Detail contents: one text, each line starting on a new line
          <span className={styles.text}>
            {lines.map((line) => (
              <span key={line} className={styles.line}>
                {line}
              </span>
            ))}
          </span>
        )}
        {children}
      </dd>
    </div>
  );
}
