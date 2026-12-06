import ProjectFact from "@/components/ProjectFact/ProjectFact";
import type { CaseStudyProject } from "@/content/projects";
import styles from "./CaseStudyDetails.module.css";

/**
 * Figma: Overview Section (desktop) / Project Details Section (tablet, mobile) —
 * the project facts under the hero, each a Website / Project fact
 * (components/ProjectFact). Content: project.caseStudy.details (content/projects.ts).
 * A description list: title = term, lines = its description.
 * Motion: each fact rises in as it scrolls into view (80ms apart when together).
 */
export default function CaseStudyDetails({ project }: { project: CaseStudyProject }) {
  const { details } = project.caseStudy;

  return (
    <section className={styles.section} aria-label="Project details">
      <dl className={`container ${styles.facts}`}>
        {details.map((fact) => (
          <ProjectFact key={fact.title} title={fact.title} lines={fact.lines} className={styles.fact} data-reveal="" />
        ))}
      </dl>
    </section>
  );
}
