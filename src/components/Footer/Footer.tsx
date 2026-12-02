import type { CSSProperties } from "react";
import { footerBackgroundHeight, footerColumns, footerCopy } from "@/content/footer";
import { mailtoHref, sectionIds } from "@/content/site";
import ContactButton from "@/components/ContactButton/ContactButton";
import SayHello from "@/components/SayHello/SayHello";
import ResponsiveImage from "@/components/ResponsiveImage";
import styles from "./Footer.module.css";

const px = (n: number) => `${n}px`;

/** Figma: Footer Section (same on Home and the case study). */
export default function Footer() {
  return (
    <footer id={sectionIds.contact} className={styles.footer}>
      <FooterBackground />

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h2 className={styles.heading}>
            <span className={styles.headingFirstLine}>
              <img src="/icons/message.svg" alt="" width={72} height={72} className={styles.icon} />
              <span>{footerCopy.headingLine1}</span>
            </span>
            <span className={styles.headingSecondLine}>{footerCopy.headingLine2}</span>
          </h2>

          <div className={styles.contactRow}>
            <div className={styles.contact}>
              <p className={styles.contactCopy}>
                {footerCopy.contactCopyStart}
                <br className={styles.copyBreak} /> {footerCopy.contactCopyEnd}
              </p>
              <div className={styles.buttonWrap}>
                <ContactButton href={mailtoHref} label={footerCopy.contactButton} />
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

/** Figma: Animated Background — three columns of faded UI shots behind a gradient mask. Static for now. */
function FooterBackground() {
  const layerStyle = {
    "--bg-h-d": px(footerBackgroundHeight.d),
    "--bg-h-t": px(footerBackgroundHeight.t),
    "--bg-h-m": px(footerBackgroundHeight.m),
  } as CSSProperties;

  return (
    <div className={styles.background} style={layerStyle} aria-hidden="true">
      {footerColumns.map((col, i) => (
        <div
          key={col.id}
          className={styles.column}
          style={
            {
              "--col-index": i,
              "--top-d": px(col.top.d),
              "--top-t": px(col.top.t),
              "--top-m": px(col.top.m),
            } as CSSProperties
          }
        >
          {col.items.map((item, j) => (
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
              <ResponsiveImage name={item.name} alt="" className={styles.shotImage} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
