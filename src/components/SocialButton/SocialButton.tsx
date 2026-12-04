import styles from "./SocialButton.module.css";

type Props = {
  href: string;
  /** Accessible name, e.g. "Zahra on LinkedIn" */
  label: string;
  icon: string;
};

/**
 * Figma: Social Button — 36×36 round button with a 20px icon. Opens in a new tab.
 * Hover: fill Neutral/800 → Neutral/700, ease out 300ms (Figma Smart Animate).
 */
export default function SocialButton({ href, label, icon }: Props) {
  return (
    <a href={href} className={styles.button} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <img src={icon} alt="" width={20} height={20} />
    </a>
  );
}
