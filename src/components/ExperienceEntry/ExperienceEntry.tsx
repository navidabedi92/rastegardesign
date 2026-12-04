import type { ExperienceEntryData } from "@/content/home";
import styles from "./ExperienceEntry.module.css";

/**
 * Figma: Experience Entry — Type=Small (mobile), Type=Medium (tablet), Type=Large (desktop).
 * Large is a row (period · role · description); Medium and Small are a column.
 * Large: period and role stay pinned, as one column, while the description
 * scrolls (CSS sticky).
 */
export default function ExperienceEntry({ entry }: { entry: ExperienceEntryData }) {
  return (
    <article className={styles.entry}>
      {/* Period + role: one pinned column on desktop; no box of its own elsewhere */}
      <div className={styles.meta}>
        <p className={styles.period}>
          <span className={styles.periodText}>{entry.period}</span>
        </p>
        <div className={styles.role}>
          <h3 className={styles.company}>{entry.company}</h3>
          <p className={styles.position}>{entry.position}</p>
        </div>
      </div>
      <p className={styles.description}>{entry.description}</p>
    </article>
  );
}
