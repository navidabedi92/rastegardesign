import type { ExperienceEntryData } from "@/content/home";
import styles from "./ExperienceEntry.module.css";

/**
 * Figma: Experience Entry — Type=Small (mobile), Type=Medium (tablet), Type=Large (desktop).
 * Large is a row (period · role · description); Medium and Small are a column.
 */
export default function ExperienceEntry({ entry }: { entry: ExperienceEntryData }) {
  return (
    <article className={styles.entry}>
      <p className={styles.period}>
        <span className={styles.periodText}>{entry.period}</span>
      </p>
      <div className={styles.role}>
        <h3 className={styles.company}>{entry.company}</h3>
        <p className={styles.position}>{entry.position}</p>
      </div>
      <p className={styles.description}>{entry.description}</p>
    </article>
  );
}
