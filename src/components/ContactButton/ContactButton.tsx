import styles from "./ContactButton.module.css";

type Props = {
  href: string;
  label: string;
};

/** Figma: Contact Button (State1) — pill button with glow outline and stars. */
export default function ContactButton({ href, label }: Props) {
  return (
    <a href={href} className={styles.button}>
      <img src="/icons/contact-stars.svg" alt="" width={160} height={56} className={styles.stars} />
      <img src="/icons/contact-glow.svg" alt="" width={184} height={74} className={styles.glow} />
      <img src="/icons/contact-glow.svg" alt="" width={184} height={74} className={styles.glow} />
      <span className={styles.pill}>{label}</span>
    </a>
  );
}
