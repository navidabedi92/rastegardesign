import { about, myStacks, testimonial, workExperience } from "@/content/home";
import { sectionIds } from "@/content/site";
import ExperienceEntry from "@/components/ExperienceEntry/ExperienceEntry";
import ResponsiveImage from "@/components/ResponsiveImage";
import StackItem from "@/components/StackItem/StackItem";
import TestimonialCard from "@/components/TestimonialCard/TestimonialCard";
import styles from "./AboutSection.module.css";

/**
 * Figma: About Section (Home): About Intro, Work Experience, My Stacks, Testimonial.
 * Motion: each part enters gently as it scrolls into view ([data-reveal], see
 * RevealOnScroll); the photo row drifts right to left endlessly (CSS marquee).
 */
export default function AboutSection() {
  return (
    <section id={sectionIds.about} className={`scroll-target section ${styles.section}`} aria-label="About">
      <div className={`container ${styles.container}`}>
        {/* About Intro */}
        <div className={styles.intro}>
          <div className={styles.copy} data-reveal="">
            <p className={styles.copyText}>{about.intro}</p>
          </div>

          {/* Profile Visual: photo row behind, profile photo on the right.
              Row and photo enter as ONE layer, after the text (never
              separately: a half-faded profile photo would let the row show
              through it, as if the photos were in front). When the text and
              this group come into view together, this one follows 300ms later. */}
          <div className={styles.visual} data-reveal="" data-reveal-step="300">
            {/* Decorative photo row: hidden from screen readers */}
            <div className={styles.marquee} aria-hidden="true">
              {/* Photos 1–5, twice: the second set makes the endless loop seamless */}
              <ul className={styles.marqueeTrack}>
                {[...about.photos, ...about.photos].map((image, i) => (
                  <li key={`${image}-${i}`} className={styles.marqueeItem}>
                    {/* eager: lazy photos inside the clipped strip only start loading once
                        visible, so they'd slide in blank. 5 small photos, cached for the copy. */}
                    <ResponsiveImage name={image} alt="" loading="eager" className={styles.marqueeImage} />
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
          <div className={styles.labelRow} data-reveal="">
            <h2 className={styles.label}>{workExperience.label}</h2>
            <span className={styles.divider} aria-hidden="true" />
          </div>
          <ol className={styles.entries}>
            {workExperience.entries.map((entry) => (
              <li key={entry.company} data-reveal="">
                <ExperienceEntry entry={entry} />
              </li>
            ))}
          </ol>
        </div>

        {/* My Stacks */}
        <div className={styles.block}>
          <div className={styles.blockLabel} data-reveal="">
            <h2 className={styles.blockTitle}>{myStacks.title}</h2>
            <p className={styles.blockDescription}>{myStacks.description}</p>
          </div>
          <div className={styles.stacks}>
            {myStacks.columns.map((column, i) => (
              <ul key={i} className={styles.stackColumn}>
                {column.map((item) => (
                  <li key={item.name} data-reveal="">
                    <StackItem item={item} newTabLabel={myStacks.newTabLabel} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className={styles.block}>
          <div className={`${styles.blockLabel} ${styles.testimonialLabel}`} data-reveal="">
            <h2 className={styles.blockTitle}>{testimonial.title}</h2>
            <p className={styles.blockDescription}>{testimonial.description}</p>
          </div>
          <TestimonialCard />
        </div>
      </div>
    </section>
  );
}
