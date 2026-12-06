import type { CaseStudyItem, CaseStudyProject } from "@/content/projects";
import CaseStudyItems, { firstHeadingId } from "./CaseStudyItems";
import styles from "./CaseStudySection.module.css";

/**
 * A case study section made of one group of items (media + narrative rows):
 * Figma Cross-Team Collaboration, Design Handoff & Documentation, Outcome &
 * Impact. Content: project.caseStudy.crossTeam / handoff / outcome.
 */
export default function CaseStudyStory({
  project,
  items,
  id,
}: {
  project: CaseStudyProject;
  items: CaseStudyItem[];
  /** Unique per section, used for heading ids (e.g. "cross-team") */
  id: string;
}) {
  return (
    <section className={styles.section} aria-labelledby={firstHeadingId(items, id)}>
      <div className={`container ${styles.container}`}>
        <CaseStudyItems items={items} idPrefix={id} project={project} />
      </div>
    </section>
  );
}
