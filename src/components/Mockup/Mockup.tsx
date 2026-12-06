import type { ReactNode } from "react";
import styles from "./Mockup.module.css";

/**
 * Figma: Monyex Mockup (2339:4969) — a device frame around a screen slot
 * (Visual Container). Size=Small / Medium / Large = mobile / tablet / desktop.
 * The slot's content (an image or a video) fills the screen, cropped to it.
 */
export default function Mockup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={className ? `${styles.mockup} ${className}` : styles.mockup}>
      <div className={styles.screen}>{children}</div>
    </div>
  );
}
