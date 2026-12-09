import styles from "./FooterContactButton.module.css";

type Props = {
  href: string;
  label: string;
  className?: string;
};

/**
 * Figma: Footer Contact Button (3282:2261) — the footer's Contact Me: the same
 * pill as the hero's Contact Button, without its stars, glow or motion.
 */
export default function FooterContactButton({ href, label, className = "" }: Props) {
  return (
    <a href={href} className={`${styles.button} ${className}`}>
      <span className={styles.pill}>{label}</span>
    </a>
  );
}
