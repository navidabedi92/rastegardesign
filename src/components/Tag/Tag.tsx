import styles from "./Tag.module.css";

/**
 * Figma: Tag (1644:3498) — a dark label, 201 wide, text centred.
 * Neutral/900, radius 6, shadow 2 2 4 black 65%; Inter Bold 14 / 140%, white.
 */
export default function Tag({ label, className }: { label: string; className?: string }) {
  return <span className={className ? `${styles.tag} ${className}` : styles.tag}>{label}</span>;
}
