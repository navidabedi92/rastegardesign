import type { ElementType } from "react";
import Tag from "@/components/Tag/Tag";
import styles from "./Tag2.module.css";

/**
 * Figma: Tag2 (1664:3841) — a Tag with a back plate of the same colour 4px
 * down-right of it, for depth. 205 × 48.
 * `as`: the root element (e.g. "li" inside a list).
 */
export default function Tag2({
  label,
  as: Root = "div",
  className,
  ...rest
}: {
  label: string;
  as?: ElementType;
  className?: string;
  "aria-hidden"?: boolean;
}) {
  return (
    <Root className={className ? `${styles.tag2} ${className}` : styles.tag2} {...rest}>
      <Tag label={label} className={styles.front} />
    </Root>
  );
}
