"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { navItems, type NavItem } from "@/content/site";
import styles from "./Navbar.module.css";

const HOME = "/";

/** Smooth-scroll to a Home section (jump with prefers-reduced-motion). */
function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // scroll-margin-top on the section keeps it clear of the fixed navbar
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.pushState(null, "", `#${id}`);
}

/** Tablet layout starts here (page width, see tokens.css). */
const TABLET_MIN_WIDTH = 834;

/** Figma: Navbar (≥834px) and Navbar-mobile (<834px), fixed to the top. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();
  const savedOverflow = useRef<string | null>(null);

  const lockScroll = () => {
    const root = document.documentElement;
    savedOverflow.current = root.style.overflow;
    root.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    if (savedOverflow.current === null) return;
    document.documentElement.style.overflow = savedOverflow.current;
    savedOverflow.current = null;
  };

  // Close synchronously: the page must be scrollable again before we scroll it.
  const closeMenu = useCallback(() => {
    unlockScroll();
    setOpen(false);
  }, []);

  const toggleMenu = () => {
    if (open) {
      closeMenu();
    } else {
      lockScroll();
      setOpen(true);
    }
  };

  // Mobile menu: close on Esc, and when the screen grows past mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    // Same breakpoint as the CSS: the page width (no scrollbar), not the window width.
    const onResize = () => document.body.clientWidth >= TABLET_MIN_WIDTH && closeMenu();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, closeMenu]);

  // Never leave the page locked (e.g. on unmount)
  useEffect(() => () => unlockScroll(), []);

  // After Esc, Chrome keeps the keyboard focus ring on the (still focused) trigger,
  // even when it is then clicked with the mouse. Re-focusing on mouse press clears it.
  const clearKeyboardFocus = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && document.activeElement === e.currentTarget) e.currentTarget.blur();
  };

  const onSectionClick = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    closeMenu();
    // On Home: stay on the page and scroll. Elsewhere: let <Link> open "/#id",
    // which lands directly on the section.
    if (pathname === HOME) {
      e.preventDefault();
      requestAnimationFrame(() => scrollToSection(sectionId));
    }
  };

  const renderLink = (item: NavItem, className: string) => {
    const cls = `${className} ${item.kind === "external" && item.accent ? styles.accent : ""}`;
    switch (item.kind) {
      case "section":
        return (
          <Link
            href={`${HOME}#${item.sectionId}`}
            className={cls}
            onClick={(e) => onSectionClick(e, item.sectionId)}
          >
            {item.label}
          </Link>
        );
      case "mailto":
        return (
          <a href={item.href} className={cls} onClick={closeMenu}>
            {item.label}
          </a>
        );
      case "external":
        return (
          <a href={item.href} className={cls} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            {item.label}
          </a>
        );
    }
  };

  return (
    <header className={`${styles.navbar} ${open ? styles.isOpen : ""}`}>
      <div className={styles.container}>
        <Link href={HOME} className={styles.logo} aria-label="Zahra — home" onClick={closeMenu}>
          <img src="/icons/logo.svg" alt="" width={39} height={20} />
        </Link>

        {/* Tablet + desktop: inline navigation */}
        <nav className={styles.navInline} aria-label="Main">
          <ul className={styles.navInlineList}>
            {navItems.map((item) => (
              <li key={item.label}>{renderLink(item, styles.navInlineLink)}</li>
            ))}
          </ul>
        </nav>

        {/* Mobile: menu trigger */}
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={toggleMenu}
          onPointerDown={clearKeyboardFocus}
        >
          <span className={styles.triggerLabel}>{open ? "close" : "menu"}</span>
          <img src={open ? "/icons/close.svg" : "/icons/menu.svg"} alt="" width={24} height={24} />
        </button>
      </div>

      {/* Mobile: open menu (Figma Navbar-mobile, State=Open04) */}
      <nav id={menuId} className={styles.navMobile} aria-label="Main" hidden={!open}>
        <ul className={styles.navMobileList}>
          {navItems.map((item) => (
            <li key={item.label}>{renderLink(item, styles.navMobileLink)}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
