import type { Metadata } from "next";
import Button from "@/components/Button/Button";
import { site } from "@/content/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `Page not found — ${site.name}`,
  robots: { index: false },
};

/**
 * 404 (out/404.html on the static site). Not in Figma (8 Dec): built from the
 * case study hero's type and spacing, and the Button component (Figma 2377:7160,
 * Type=Small on every size, so it never outweighs the title).
 * Enters like a case study hero (0.5s after the navbar).
 */
export default function NotFound() {
  return (
    <section className={styles.section} aria-labelledby="not-found-title">
      <div className={styles.container} data-reveal="" data-reveal-start="500">
        <p className={styles.label}>404</p>
        <h1 className={styles.title} id="not-found-title">
          This page doesn&rsquo;t exist
        </h1>
        <p className={styles.text}>The link may be broken, or the page may have moved.</p>
        <Button href="/" size="small" className={styles.button}>
          Back to Home
        </Button>
      </div>
    </section>
  );
}
