import type { ReactNode } from "react";
import type { Narrative } from "@/content/projects";
import styles from "./NarrativeRow.module.css";

/**
 * Figma: Website / Narrative row (component set 1626:538) — a heading and a
 * Body slot. Layout=Wide (desktop): side by side. Layout=Stacked01 (tablet) /
 * Stacked02 (mobile): stacked.
 * The Body slot holds the section's rich text and, optionally, more content
 * after it (`children`, e.g. actions), 46 apart.
 * Used by the case study's narrative sections (Challenge, …).
 * Motion (MOTION.md › Case study sections – entrance): on tablet and mobile the
 * heading and each block (paragraph, list, titled paragraph) rise in one by one
 * ([data-reveal="compact"]); on desktop the whole row enters as one unit — the
 * wrapper around the row carries [data-reveal="desktop"].
 */
export default function NarrativeRow({
  narrative,
  headingId,
  children,
}: {
  narrative: Narrative;
  headingId: string;
  children?: ReactNode;
}) {
  return (
    <div className={styles.row}>
      <h2 id={headingId} className={styles.heading} data-reveal="compact">
        {narrative.heading}
      </h2>
      <div className={styles.body}>
        {/* Content / Rich narrative */}
        <div className={styles.richText}>
          {narrative.body.map((block, i) => {
            if (typeof block === "string")
              return (
                <p key={i} data-reveal="compact">
                  {block}
                </p>
              );
            if ("list" in block)
              return (
                <ul key={i} className={styles.list} data-reveal="compact">
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            // Titled paragraph: a bold title with its text right under it
            return (
              <div key={i} data-reveal="compact">
                <h3 className={styles.blockTitle}>{block.title}</h3>
                <p>{block.text}</p>
              </div>
            );
          })}
        </div>
        {children}
      </div>
    </div>
  );
}
