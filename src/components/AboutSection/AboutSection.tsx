import { about, myStacks, testimonial, workExperience } from "@/content/home";
import { sectionIds } from "@/content/site";
import ExperienceEntry from "@/components/ExperienceEntry/ExperienceEntry";
import ResponsiveImage from "@/components/ResponsiveImage";
import StackItem from "@/components/StackItem/StackItem";
import TestimonialCard from "@/components/TestimonialCard/TestimonialCard";
import styles from "./AboutSection.module.css";

/**
 * Figma: About Section (Home): About Intro, Work Experience, My Stacks, Testimonial.
 * Static for now (no marquee motion).
 */
export default function AboutSection() {
  return (
    <section id={sectionIds.about} className={`scroll-target section ${styles.section}`} aria-label="About">
      <div className={`container ${styles.container}`}>
        {/* About Intro */}
        <div className={styles.intro}>
          <div className={styles.copy}>
            <p className={styles.copyText}>{about.intro}</p>
          </div>

          {/* Profile Visual: photo row behind, profile photo on the right */}
          <div className={styles.visual}>
            {/* Decorative photo row: hidden from screen readers */}
            <div className={styles.marquee} aria-hidden="true">
              <ul className={styles.marqueeTrack}>
                {about.photos.map((image) => (
                  <li key={image} className={styles.marqueeItem}>
                    <ResponsiveImage name={image} alt="" className={styles.marqueeImage} />
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.profile}>
              <ResponsiveImage
                name={about.profilePhoto.image}
                alt={about.profilePhoto.alt}
                className={styles.profileImage}
              />
            </div>
          </div>
        </div>

        {/* Work Experience */}
        <div className={styles.experience}>
          <div className={styles.labelRow}>
            <h2 className={styles.label}>{workExperience.label}</h2>
            <span className={styles.divider} aria-hidden="true" />
          </div>
          <ol className={styles.entries}>
            {workExperience.entries.map((entry) => (
              <li key={entry.company}>
                <ExperienceEntry entry={entry} />
              </li>
            ))}
          </ol>
        </div>

        {/* My Stacks */}
        <div className={styles.block}>
          <div className={styles.blockLabel}>
            <h2 className={styles.blockTitle}>{myStacks.title}</h2>
            <p className={styles.blockDescription}>{myStacks.description}</p>
          </div>
          <div className={styles.stacks}>
            {myStacks.columns.map((column, i) => (
              <ul key={i} className={styles.stackColumn}>
                {column.map((item) => (
                  <li key={item.name}>
                    <StackItem item={item} newTabLabel={myStacks.newTabLabel} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className={styles.block}>
          <div className={`${styles.blockLabel} ${styles.testimonialLabel}`}>
            <h2 className={styles.blockTitle}>{testimonial.title}</h2>
            <p className={styles.blockDescription}>{testimonial.description}</p>
          </div>
          <TestimonialCard />
        </div>
      </div>
    </section>
  );
}
