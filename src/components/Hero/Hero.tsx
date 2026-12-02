import { hero } from "@/content/home";
import { mailtoHref } from "@/content/site";
import Avatar from "@/components/Avatar/Avatar";
import ContactButton from "@/components/ContactButton/ContactButton";
import SayHello from "@/components/SayHello/SayHello";
import styles from "./Hero.module.css";

/**
 * Figma: Hero Section (Home). Static for now — the shapes only show their
 * resting state; their motion ("Square rolls in") comes later from MOTION.md.
 */
export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.container}`}>
        {/* Heading Container */}
        <h1 className={styles.heading} aria-label={hero.headingLabel}>
          <span className={styles.line} aria-hidden="true">
            <span className={styles.lineText}>{hero.headingLine1}</span>
            <span className={styles.decorationSquare}>
              <BigSquare />
            </span>
          </span>
          <span className={`${styles.line} ${styles.lineTwo}`} aria-hidden="true">
            <span className={styles.decorationGrid}>
              <SquareGrid />
            </span>
            <span className={styles.lineText}>{hero.headingLine2}</span>
          </span>
        </h1>

        {/* Intro Container */}
        <div className={styles.intro}>
          <p className={styles.introCopy}>{hero.intro}</p>
          <ContactButton href={mailtoHref} label={hero.contactButton} />
          <SayHello label={hero.sayHello} className={styles.sayHello} />
          {/* Avatar Container: absolute in Figma, pinned right/top */}
          <div className={styles.avatar}>
            <Avatar alt={hero.avatarAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Figma: Animated Decoration → Big Square (resting state: grey square only). */
function BigSquare() {
  return (
    <span className={styles.bigSquare}>
      <span className={styles.bigSquareGrey} />
    </span>
  );
}

/** Figma: Animated Decoration → Square Grid. 5×5 on desktop, 4×4 on tablet. */
function SquareGrid() {
  const cells = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const desktopOnly = row === 4 || col === 4;
      cells.push(<span key={`${row}-${col}`} className={`${styles.cell} ${desktopOnly ? styles.cellDesktopOnly : ""}`} />);
    }
  }
  return <span className={styles.grid}>{cells}</span>;
}
