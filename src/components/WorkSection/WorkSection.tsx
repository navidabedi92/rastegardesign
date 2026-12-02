import { workSection } from "@/content/home";
import { projects } from "@/content/projects";
import { sectionIds } from "@/content/site";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import styles from "./WorkSection.module.css";

/** Figma: Work Section (Home) — "Recent Works" title, then the project cards. Static for now. */
export default function WorkSection() {
  return (
    <section id={sectionIds.work} className={`scroll-target ${styles.section}`} aria-labelledby="work-title">
      <h2 id="work-title" className={styles.title}>
        {workSection.title}
      </h2>
      <div className={`container-wide ${styles.cards}`}>
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i + 1} total={projects.length} />
        ))}
      </div>
    </section>
  );
}
