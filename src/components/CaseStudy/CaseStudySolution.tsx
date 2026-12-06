import type { CaseStudyProject } from "@/content/projects";
import CaseStudyItems, { firstHeadingId } from "./CaseStudyItems";
import styles from "./CaseStudySection.module.css";

/**
 * Figma: Solution Section — groups (Intro, Forms, Tables, Dashboard, Design
 * System) of images, Before / After comparisons, the video mockup and
 * narrative rows. Content: project.caseStudy.solution (content/projects.ts).
 */
export default function CaseStudySolution({ project }: { project: CaseStudyProject }) {
  const { solution } = project.caseStudy;
  // The section is named by its first narrative heading ("The Solution…")
  const g = solution.findIndex((group) => group.some((item) => item.type === "narrative"));
  const labelledBy = g < 0 ? undefined : firstHeadingId(solution[g], `solution-${g + 1}`);

  return (
    <section className={styles.section} aria-labelledby={labelledBy}>
      <div className={`container ${styles.container}`}>
        {solution.map((group, i) => (
          <CaseStudyItems key={i} items={group} idPrefix={`solution-${i + 1}`} project={project} />
        ))}
      </div>
    </section>
  );
}
