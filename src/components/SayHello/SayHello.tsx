import { site } from "@/content/site";
import SocialButton from "@/components/SocialButton/SocialButton";
import styles from "./SayHello.module.css";

/** Figma: "LinkedIn" group — "SAY HELLO" + Social Button. Used in the Hero and the Footer. */
export default function SayHello({ label = "SAY HELLO", className }: { label?: string; className?: string }) {
  return (
    <div className={`${styles.sayHello} ${className ?? ""}`}>
      <span className={styles.label}>{label}</span>
      <SocialButton href={site.linkedinUrl} label="Zahra on LinkedIn" icon="/icons/linkedin.svg" />
    </div>
  );
}
