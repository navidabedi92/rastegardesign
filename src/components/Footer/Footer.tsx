import type { CSSProperties } from "react";
import { footerBackgroundHeight, footerColumns, footerCopy, footerScrollSpeed, footerShotGap } from "@/content/footer";
import { mailtoHref, sectionIds } from "@/content/site";
import FooterContactButton from "@/components/FooterContactButton/FooterContactButton";
import SayHello from "@/components/SayHello/SayHello";
import ResponsiveImage from "@/components/ResponsiveImage";
import styles from "./Footer.module.css";

const px = (n: number) => `${n}px`;
const SIZES = ["d", "t", "m"] as const;
/** Copies of each column's set: one above and one below the one Figma shows, so
 *  the column always covers the view while it moves by one set per loop. */
const COPIES = 3;

/**
 * Figma: Footer Section (same on Home and the case study).
 * Motion: heading, then the contact row, enter gently as they scroll into view
 * ([data-reveal], RevealOnScroll in the layout); the background columns drift
 * endlessly (FooterBackground).
 */
export default function Footer() {
  return (
    <footer id={sectionIds.contact} className={styles.footer}>
      <FooterBackground />

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h2 className={styles.heading} data-reveal="">
            <span className={styles.headingFirstLine}>
              <img src="/icons/message.svg" alt="" width={72} height={72} className={styles.icon} />
              <span>{footerCopy.headingLine1}</span>
            </span>
            <span className={styles.headingSecondLine}>{footerCopy.headingLine2}</span>
          </h2>

          <div className={styles.contactRow} data-reveal="">
            <div className={styles.contact}>
              <p className={styles.contactCopy}>
                {footerCopy.contactCopyStart}
                <br className={styles.copyBreak} /> {footerCopy.contactCopyEnd}
              </p>
              <div className={styles.buttonWrap}>
                <FooterContactButton href={mailtoHref} label={footerCopy.contactButton} />
                <img
                  src="/icons/arrow-decoration.svg"
                  alt=""
                  width={167}
                  height={167}
                  className={styles.arrow}
                />
              </div>
            </div>

            <SayHello label={footerCopy.sayHello} className={styles.sayHello} />
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Figma: Animated Background — three columns of faded UI shots behind a gradient
 * mask. Motion (Figma C01–C03): columns 1 and 3 drift up, column 2 down, at a
 * constant speed, forever. Each column holds its set of shots three times, the
 * middle copy exactly where Figma places it; one loop moves it by one set
 * (shots + gaps), so the next copy lands where the previous one was: seamless.
 * Reduced motion: still, as in the Figma layout.
 */
function FooterBackground() {
  const layerStyle = {
    "--bg-h-d": px(footerBackgroundHeight.d),
    "--bg-h-t": px(footerBackgroundHeight.t),
    "--bg-h-m": px(footerBackgroundHeight.m),
  } as CSSProperties;

  return (
    <div className={styles.background} style={layerStyle} aria-hidden="true">
      {footerColumns.map((col) => {
        const vars: Record<string, string | number> = { "--dir": col.direction === "up" ? -1 : 1 };
        for (const size of SIZES) {
          const period = col.items.reduce((sum, item) => sum + item.height[size] + footerShotGap[size], 0);
          vars[`--top-${size}`] = px(col.top[size] - period);
          vars[`--period-${size}`] = px(period);
          vars[`--duration-${size}`] = `${(period / footerScrollSpeed[size]).toFixed(2)}s`;
        }
        const shots = Array.from({ length: COPIES }, () => col.items).flat();

        return (
          <div key={col.id} className={styles.column} style={vars as CSSProperties}>
            {shots.map((item, j) => (
              <div
                key={`${col.id}-${j}`}
                className={styles.shot}
                style={
                  {
                    "--h-d": px(item.height.d),
                    "--h-t": px(item.height.t),
                    "--h-m": px(item.height.m),
                  } as CSSProperties
                }
              >
                {/* eager: lazy images inside the clipped layer would only load once
                    visible and drift in blank */}
                <ResponsiveImage name={item.name} alt="" loading="eager" fetchPriority="low" className={styles.shotImage} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
