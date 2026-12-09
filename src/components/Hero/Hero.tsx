import { hero } from "@/content/home";
import { mailtoHref } from "@/content/site";
import Avatar from "@/components/Avatar/Avatar";
import ContactButton from "@/components/ContactButton/ContactButton";
import FooterContactButton from "@/components/FooterContactButton/FooterContactButton";
import SayHello from "@/components/SayHello/SayHello";
import HeroMotion from "./HeroMotion";
import styles from "./Hero.module.css";

/**
 * Figma: Hero Section (Home).
 * Motion (MOTION.md › Hero): the entrance is CSS (Hero.module.css), the heading
 * decorations loop from Figma's keyframes (HeroMotion + heroDecorationMotion).
 */
export default function Hero() {
  return (
    <HeroMotion className={styles.hero} ariaLabel="Introduction">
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

        {/* Intro Container (enters as one unit; the avatar follows once it has landed) */}
        <div className={styles.intro}>
          <p className={styles.introCopy}>{hero.intro}</p>
          {/* Mobile: the static Footer Contact Button; tablet and desktop: the animated Contact Button */}
          <FooterContactButton href={mailtoHref} label={hero.contactButton} className={styles.contactButtonMobile} />
          <ContactButton href={mailtoHref} label={hero.contactButton} animated className={styles.contactButton} />
          <SayHello label={hero.sayHello} className={styles.sayHello} />
          {/* Avatar Container: absolute in Figma, pinned right/top */}
          <div className={styles.avatar} data-entrance-last="">
            <Avatar alt={hero.avatarAlt} />
          </div>
        </div>
      </div>
    </HeroMotion>
  );
}

/**
 * An element animated by HeroMotion. Figma animates x, y, rotation and scale on
 * separate tracks, so each one gets its own nested layer: x › y › rotate › scale.
 * Opacity is animated on the innermost (scale) layer.
 */
function Animated({ name, layers, className }: { name: string; layers: ("x" | "y" | "rotate")[]; className: string }) {
  let node = <span className={className} data-motion={name} data-layer="scale" />;
  for (const layer of [...layers].reverse()) {
    node = (
      <span className={styles.layer} data-motion={name} data-layer={layer}>
        {node}
      </span>
    );
  }
  return node;
}

/** Figma: Animated Decoration → Big Square (47×59): glow, grey square, ring, lit square. */
function BigSquare() {
  return (
    <span className={`${styles.bigSquare} ${styles.decorationEntrance}`}>
      <Animated name="glow" layers={[]} className={styles.glow} />
      <Animated name="grey" layers={[]} className={styles.bigSquareGrey} />
      <Animated name="ring" layers={[]} className={styles.ring} />
      <span className={styles.litPosition}>
        <Animated name="lit" layers={["x", "y", "rotate"]} className={styles.litSquare} />
      </span>
    </span>
  );
}

/**
 * Figma: Animated Decoration → Square Grid. 5×5 on desktop, 4×4 on tablet.
 * Cells are named "Cell col-row" in Figma; the stepping square rolls in and climbs it.
 */
function SquareGrid() {
  const cells = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const desktopOnly = row === 4 || col === 4;
      cells.push(
        <span
          key={`${col}-${row}`}
          data-cell={`${col}-${row}`}
          className={`${styles.cell} ${desktopOnly ? styles.cellDesktopOnly : ""}`}
        />,
      );
    }
  }
  return (
    <span className={`${styles.grid} ${styles.decorationEntrance}`}>
      {cells}
      <span className={styles.steppingPosition}>
        <Animated name="stepping" layers={["x", "y", "rotate"]} className={styles.steppingSquare} />
      </span>
    </span>
  );
}
