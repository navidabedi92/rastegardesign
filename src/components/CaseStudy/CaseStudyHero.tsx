import type { CSSProperties } from "react";
import ResponsiveImage from "@/components/ResponsiveImage";
import Tag2 from "@/components/Tag2/Tag2";
import type { CaseStudyProject } from "@/content/projects";
import styles from "./CaseStudyHero.module.css";

/** Copies of the discipline set in the row (enough to fill very wide screens; the loop will need them too) */
const COPIES = 4;

/**
 * Figma: Case Study Hero Section — label (project name), title, hero image and
 * the Disciplines Marquee. Content: project.caseStudy.hero (content/projects.ts).
 * Motion (MOTION.md › Case study): heading, image and marquee rise in on load,
 * 0.5s after the navbar starts ([data-reveal], [data-reveal-start]); the
 * marquee drifts left endlessly, fading at both edges (CSS).
 */
export default function CaseStudyHero({ project }: { project: CaseStudyProject }) {
  const { title, image, imageAlt, disciplines } = project.caseStudy.hero;

  return (
    <section className={styles.hero} aria-labelledby="case-study-title">
      <div className={`container ${styles.container}`}>
        {/* Heading Container */}
        <header className={styles.heading} data-reveal="" data-reveal-start="500">
          <p className={styles.label}>{project.name}</p>
          <h1 id="case-study-title" className={styles.title}>
            {title}
          </h1>
        </header>

        {/* moneyx-cs-hero-desktop / -tablet / -mobile, radius 28 */}
        <div className={styles.image} data-reveal="">
          <ResponsiveImage name={image} alt={imageAlt} loading="eager" fetchPriority="high" className={styles.imageImg} />
        </div>

        {/* Disciplines Marquee: fixed-width frame (390 / 770 / 1272), centred.
            The first set is the readable list; the repeats are aria-hidden. */}
        <div className={styles.marquee} data-reveal="">
          <ul
            className={styles.track}
            aria-label="Disciplines"
            // One loop = one set of tags, so the drift is seamless for any number of them
            style={{ "--tag-count": disciplines.length } as CSSProperties}
          >
            {Array.from({ length: COPIES }, (_, copy) =>
              disciplines.map((d) => (
                <Tag2 key={`${copy}-${d}`} as="li" label={d} className={styles.tag} aria-hidden={copy > 0 || undefined} />
              )),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
