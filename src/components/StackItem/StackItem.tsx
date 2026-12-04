import type { StackItemData } from "@/content/home";
import styles from "./StackItem.module.css";

/**
 * Figma: Stack Item (State=Default / Hovered). The whole item is a link to the
 * tool's website and opens in a new tab (BRIEF §5). Hover animates like Figma's
 * Smart Animate (ease out, 300ms).
 */
export default function StackItem({ item, newTabLabel }: { item: StackItemData; newTabLabel: string }) {
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={styles.item}>
      {/* Logo Container */}
      <span className={styles.logo}>
        <img src={item.icon} alt="" width={24} height={24} />
      </span>
      {/* Stack Content */}
      <span className={styles.content}>
        <span className={styles.name}>{item.name}</span>{" "}
        <span className={styles.description}>{item.description}</span>
        <span className="visually-hidden"> {newTabLabel}</span>
      </span>
      {/* Icon/Arrow-Right: turns up-right on hover */}
      <svg className={styles.arrow} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 11.7256C4 11.3459 4.28215 11.0321 4.64823 10.9824L4.75 10.9756H19.75C20.1642 10.9756 20.5 11.3114 20.5 11.7256C20.5 12.1053 20.2178 12.4191 19.8518 12.4687L19.75 12.4756L4.75 12.4756C4.33579 12.4756 4 12.1398 4 11.7256Z" />
        <path d="M13.1739 6.23247C12.8804 5.94021 12.8794 5.46534 13.1717 5.17181C13.4373 4.90497 13.854 4.87987 14.148 5.09709L14.2323 5.16953L20.2823 11.1935C20.5499 11.46 20.5743 11.8781 20.3553 12.1722L20.2824 12.2564L14.2324 18.2814C13.9389 18.5737 13.464 18.5727 13.1717 18.2792C12.906 18.0124 12.8826 17.5957 13.1011 17.3025L13.1739 17.2186L18.6899 11.7247L13.1739 6.23247Z" />
      </svg>
    </a>
  );
}
