import { workSection } from "@/content/home";
import { projects } from "@/content/projects";
import { sectionIds } from "@/content/site";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import ProjectCursor from "@/components/ProjectCursor/ProjectCursor";
import WorkStack from "./WorkStack";
import styles from "./WorkSection.module.css";

/**
 * Figma: Work Section (Home) — "Recent Works" title, then the project cards.
 * Motion: the title and the first card enter gently, as one unit ([data-reveal]
 * on the wrapper); on tablet and
 * desktop the cards then stack as you scroll (WorkStack); on mobile each card
 * enters gently instead.
 */
export default function WorkSection() {
  return (
    <section id={sectionIds.work} className={`scroll-target ${styles.section}`} aria-labelledby="work-title">
      {/* Title + cards enter as one unit (fading as one layer, so the title
          never shows through the half-faded first card) */}
      <div className={styles.unit} data-reveal="">
        <h2 id="work-title" className={styles.title}>
          {workSection.title}
        </h2>
        <WorkStack className={`container-wide ${styles.cards}`}>
          {projects.map((project, i) => (
            // slot: sticky (and its own gentle entrance on mobile) · layer: leans back when covered
            <div
              key={project.slug}
              className={styles.slot}
              data-stack-slot=""
              data-reveal={i === 0 ? undefined : "mobile"}
            >
              <div className={styles.layer} data-stack-layer="">
                <ProjectCard project={project} index={i + 1} total={projects.length} />
              </div>
            </div>
          ))}
        </WorkStack>
      </div>
      {/* Cursor pill over the project cards (mouse only) */}
      <ProjectCursor labels={workSection.cursor} />
    </section>
  );
}
