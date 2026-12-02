import ResponsiveImage from "@/components/ResponsiveImage";
import styles from "./Avatar.module.css";

/** Figma: Avatar Container — 91×91 Neutral/800 shape with a 74×74 round photo. */
export default function Avatar({ alt, className }: { alt: string; className?: string }) {
  return (
    <div className={`${styles.avatar} ${className ?? ""}`}>
      <img src="/icons/avatar-shape.svg" alt="" width={91} height={91} className={styles.shape} />
      <ResponsiveImage name="avatar" alt={alt} loading="eager" className={styles.photo} />
    </div>
  );
}
