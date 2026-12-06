import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

/**
 * Figma: Button (2377:7160) — a big pill link with underlined text
 * (used for "Next Project").
 *   Type=Large: Inter Tight Bold 68 / 120%, padding 8 68 20.
 *   Type=Small: Inter Bold 36 / 120%, padding 4 68 12.
 *   State=Default/Enabled: Neutral/800 · State=Hovered: Neutral/700.
 * `size="responsive"`: Small below 834, Large from 834 (as on the case study).
 */
export default function Button({
  href,
  children,
  size = "responsive",
  className,
}: {
  href: string;
  children: ReactNode;
  size?: "large" | "small" | "responsive";
  className?: string;
}) {
  const cls = [styles.button, styles[size], className].filter(Boolean).join(" ");
  return (
    <Link href={href} className={cls}>
      <span className={styles.label}>{children}</span>
    </Link>
  );
}
