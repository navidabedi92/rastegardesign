import NarrativeRow from "@/components/NarrativeRow/NarrativeRow";
import type { CaseStudyProject } from "@/content/projects";
import styles from "./CaseStudySection.module.css";

/**
 * Figma: Challenge Section — one narrative row (heading + body).
 * Content: project.caseStudy.challenge (content/projects.ts).
 * Motion: the row rises in as one unit on desktop; below 1440 its heading and
 * paragraphs enter one by one (NarrativeRow).
 */
export default function CaseStudyChallenge({ project }: { project: CaseStudyProject }) {
  return (
    <section className={styles.section} aria-labelledby="challenge-title">
      <div className="container" data-reveal="desktop">
        <NarrativeRow narrative={project.caseStudy.challenge} headingId="challenge-title" />
      </div>
    </section>
  );
}
