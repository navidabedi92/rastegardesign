import Link from "next/link";
import type { Project, ProjectService } from "@/content/projects";
import { workSection } from "@/content/home";
import ResponsiveImage from "@/components/ResponsiveImage";
import styles from "./ProjectCard.module.css";

type Props = {
  project: Project;
  /** 1-based position, for the "01 / 03" counter */
  index: number;
  total: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Figma: Project Card — one component, three variants by screen size:
 * Type=Large (desktop) · Type=Medium (tablet) · Type=Small (mobile).
 * Projects with a case study are clickable (the whole card); the others are not.
 * [data-cursor]: which cursor pill shows over the card (ProjectCursor).
 */
export default function ProjectCard({ project, index, total }: Props) {
  const { card } = project;
  const labels = workSection.cardLabels;

  return (
    <article
      className={`${styles.card} ${project.hasCaseStudy ? styles.isLink : ""} ${index > 1 ? styles.noShadow : ""}`}
      data-cursor={project.hasCaseStudy ? "view" : "soon"}
    >
      {/* Card fill: blurred, darkened project photo (Figma: image fill + Noise Rectangle) */}
      <img src={`/images/${card.background}.webp`} alt="" className={styles.background} loading="lazy" decoding="async" />
      {card.mobileFill && (
        // Mobile only: extra fill over the image (Figma), under the noise layer
        <span className={styles.mobileFill} style={{ backgroundColor: card.mobileFill }} aria-hidden="true" />
      )}
      <span className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        {/* Left: description, outcome, number and name */}
        <div className={styles.info}>
          <div className={styles.descriptionAndImpact}>
            <p className={styles.description}>{card.description}</p>
            <div className={styles.impact}>
              <p className={styles.label}>{labels.outcome}</p>
              <p className={styles.impactCopy}>{card.outcome}</p>
            </div>
          </div>

          <div className={styles.name}>
            <p className={styles.counter}>
              <span>{pad(index)}</span>
              <span className={styles.counterTotal}>/ {pad(total)}</span>
            </p>
            <h3 className={styles.title}>
              {project.hasCaseStudy ? (
                <Link href={`/work/${project.slug}`} className={styles.link}>
                  {project.name}
                </Link>
              ) : (
                <>
                  {project.name}
                  <span className="visually-hidden"> {workSection.comingSoonNote}</span>
                </>
              )}
            </h3>
          </div>
        </div>

        {/* Middle: product mockup */}
        <div className={styles.mockup}>
          <ResponsiveImage name={card.image} alt={card.imageAlt} className={styles.mockupImage} />
          {!project.hasCaseStudy && (
            // Mobile and tablet (Figma: Project Hover2 on the Home – Mobile / Tablet cards). Screen
            // readers already hear workSection.comingSoonNote after the name.
            <span className={styles.comingSoon} aria-hidden="true">
              {workSection.cursor.soon}
            </span>
          )}
        </div>

        {/* Right: year, role, services */}
        <div className={styles.meta}>
          <div className={styles.metaTop}>
            <div className={styles.metaGroup}>
              <p className={styles.label}>{labels.year}</p>
              <p className={styles.year}>{card.year}</p>
            </div>
            <div className={styles.metaGroup}>
              <p className={styles.label}>{labels.role}</p>
              <p className={styles.metaCopy}>{card.role}</p>
            </div>
          </div>
          <div className={styles.metaGroup}>
            <p className={styles.label}>{labels.services}</p>
            <ul className={styles.services}>
              {card.services.map((service) => (
                <Service key={typeof service === "string" ? service : service.text} service={service} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function Service({ service }: { service: ProjectService }) {
  if (typeof service === "string") return <li className={styles.metaCopy}>{service}</li>;
  return (
    <li className={styles.metaCopy}>
      <span className={styles.notTablet}>{service.text}</span>
      <span className={styles.onlyTablet}>{service.tablet}</span>
    </li>
  );
}
