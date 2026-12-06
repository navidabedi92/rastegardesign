import { testimonial } from "@/content/home";
import styles from "./TestimonialCard.module.css";

/** Figma: Testimoial Card — Type=Large (desktop) / Medium (tablet) / Small (mobile). */
export default function TestimonialCard() {
  const { quote, author } = testimonial;
  return (
    <figure className={styles.card} data-reveal="">
      {/* Testimonial Container: quote icon + copy */}
      <div className={styles.quoteContainer}>
        <img src="/icons/quote.svg" alt="" width={40} height={40} className={styles.quoteIcon} />
        <blockquote className={styles.quote}>
          <p>{quote}</p>
        </blockquote>
      </div>
      {/* Author Container (photo only when one is set in content/home.ts) */}
      <figcaption className={styles.author}>
        {author.photo && (
          <img
            src={author.photo}
            alt={author.photoAlt ?? ""}
            width={50}
            height={50}
            loading="lazy"
            decoding="async"
            className={styles.avatar}
          />
        )}
        <span className={styles.authorInfo}>
          <span className={styles.authorName}>{author.name}</span>
          <span className={styles.authorRole}>{author.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
