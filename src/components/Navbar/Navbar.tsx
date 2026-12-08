"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { navItems, type NavItem } from "@/content/site";
import styles from "./Navbar.module.css";

const HOME = "/";

/**
 * Mobile menu closing (MOTION.md › Mobile menu): the items fold back up, last
 * one first, 40ms apart, 0.3s each (Navbar.module.css › Closing). The panel goes
 * when the first item has folded away.
 */
const MENU_FOLD_STAGGER_MS = 40;
const MENU_FOLD_MS = 300;
const MENU_CLOSE_MS = (navItems.length - 1) * MENU_FOLD_STAGGER_MS + MENU_FOLD_MS;

type MenuState = "closed" | "open" | "closing";

/**
 * While a smooth navbar scroll runs, lay the Work card stack flat (no pinning,
 * no recede; WorkSection.module.css) so the page arrives in one clean move.
 * Only when the cards are off screen at the start, so nothing visibly snaps.
 * Back to normal once the scroll has ended (or the user takes over).
 */
function flattenStackDuringScroll() {
  const slots = document.querySelectorAll("[data-stack-slot]");
  const onScreen = Array.from(slots).some((slot) => {
    const r = slot.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  });
  if (!slots.length || onScreen) return;

  const root = document.documentElement;
  root.setAttribute("data-nav-scrolling", "");
  let done = false;
  let frame = 0;
  let last = window.scrollY;
  let still = 0;
  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("scrollend", finish);
    root.removeAttribute("data-nav-scrolling");
  };
  window.addEventListener("scrollend", finish);
  // Fallback where scrollend is missing (and if no scroll happens at all):
  // done once the position has not changed for ~10 frames.
  const watch = () => {
    if (Math.abs(window.scrollY - last) < 1) {
      if (++still > 10) return finish();
    } else {
      still = 0;
      last = window.scrollY;
    }
    frame = requestAnimationFrame(watch);
  };
  frame = requestAnimationFrame(watch);
}

/** Smooth-scroll to a Home section (jump with prefers-reduced-motion). */
function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) flattenStackDuringScroll();
  // scroll-margin-top on the section sets where it lands (globals.css, About)
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.pushState(null, "", `#${id}`);
}

/** Smooth-scroll back to the hero at the top of Home (jump with prefers-reduced-motion). */
function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) flattenStackDuringScroll();
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  // Drop a section hash (e.g. "/#about") so the address is plain "/" again
  if (location.hash) history.pushState(null, "", HOME);
}

/** Tablet layout starts here (page width, see tokens.css). */
const TABLET_MIN_WIDTH = 834;

/**
 * Active section (MOTION.md › Navbar active section): the item of the section
 * the visitor is in is selected (CSS .isActive, with a short fade).
 * "In a section" = the section crosses the focus line, 35% down the screen; in
 * the hero nothing is active. The footer counts as "contact", but no item is
 * selected there: Contact opens the email app (an action, like Get CV), so it
 * never shows as a place you're in (8 Dec). On a case study
 * (/work/…) Work is active, as the case study belongs to Work; on any other
 * page (the 404) nothing is.
 */
const ACTIVE_SECTIONS = ["work", "about", "contact"] as const;
const FOCUS_LINE = 0.35;

function sectionInView(): string | null {
  const focus = window.innerHeight * FOCUS_LINE;
  const atBottom = window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 2;
  let active: string | null = null;
  for (const id of ACTIVE_SECTIONS) {
    const section = document.getElementById(id);
    if (section && (section.getBoundingClientRect().top <= focus || (atBottom && id === "contact"))) active = id;
  }
  return active;
}

function useActiveSection(pathname: string): string | null {
  const onHome = pathname === HOME;
  const onWork = pathname.startsWith("/work/");
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!onHome) {
      setActive(onWork ? "work" : null);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(sectionInView());
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(frame);
    };
  }, [onHome, onWork]);
  return active;
}

export default function Navbar() {
  const [menu, setMenu] = useState<MenuState>("closed");
  const open = menu === "open";
  const closeTimer = useRef(0);
  const menuId = useId();
  const pathname = usePathname();
  const savedOverflow = useRef<string | null>(null);

  // Entrance on every page (MOTION.md › Hero – entrance, Page transitions). The header
  // is re-created on every page change and when the page comes back from the browser
  // cache, so the entrance starts from the beginning each time a page is entered.
  const [restored, setRestored] = useState(0);
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setRestored((n) => n + 1);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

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

  // The page is unlocked at once (it must be scrollable before we scroll it); the
  // menu folds away over it. `animate: false` = gone at once: when another page
  // opens (the page transition takes over) or the screen grows past mobile.
  const closeMenu = useCallback((animate = true) => {
    unlockScroll();
    window.clearTimeout(closeTimer.current);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!animate || reducedMotion) {
      setMenu("closed");
      return;
    }
    setMenu((state) => (state === "closed" ? state : "closing"));
    closeTimer.current = window.setTimeout(() => setMenu("closed"), MENU_CLOSE_MS);
  }, []);

  const toggleMenu = () => {
    if (open) {
      closeMenu();
    } else {
      // Also while it is still folding away: it opens again
      window.clearTimeout(closeTimer.current);
      lockScroll();
      setMenu("open");
    }
  };

  // Mobile menu: close on Esc, and when the screen grows past mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    // Same breakpoint as the CSS: the page width (no scrollbar), not the window width.
    const onResize = () => document.body.clientWidth >= TABLET_MIN_WIDTH && closeMenu(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, closeMenu]);

  const activeSection = useActiveSection(pathname);

  // Never leave the page locked (e.g. on unmount)
  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      unlockScroll();
    },
    [],
  );

  // After Esc, Chrome keeps the keyboard focus ring on the (still focused) trigger,
  // even when it is then clicked with the mouse. Re-focusing on mouse press clears it.
  const clearKeyboardFocus = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && document.activeElement === e.currentTarget) e.currentTarget.blur();
  };

  const onSectionClick = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    closeMenu(pathname === HOME);
    // On Home: stay on the page and scroll. Elsewhere: let <Link> open "/#id",
    // which lands directly on the section.
    if (pathname === HOME) {
      e.preventDefault();
      requestAnimationFrame(() => scrollToSection(sectionId));
    }
  };

  // Logo: on Home, scroll to the hero. Elsewhere, <Link> opens Home at the top.
  const onLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    closeMenu(pathname === HOME);
    if (pathname === HOME) {
      e.preventDefault();
      requestAnimationFrame(scrollToTop);
    }
  };

  const renderLink = (item: NavItem, className: string) => {
    // Only items that take you to a place can be selected (Work, About)
    const isActive = item.kind === "section" && item.sectionId === activeSection;
    const cls = `${className} ${item.kind === "external" && item.accent ? styles.accent : ""} ${isActive ? styles.isActive : ""}`;
    // Screen readers: "current location" on Home (not on the case study)
    const current = isActive && pathname === HOME ? { "aria-current": "location" as const } : {};
    switch (item.kind) {
      case "section":
        return (
          <Link
            href={`${HOME}#${item.sectionId}`}
            className={cls}
            {...current}
            onClick={(e) => onSectionClick(e, item.sectionId)}
          >
            {item.label}
          </Link>
        );
      case "mailto":
        return (
          <a href={item.href} className={cls} onClick={() => closeMenu()} {...current}>
            {item.label}
          </a>
        );
      case "external":
        return (
          <a href={item.href} className={cls} target="_blank" rel="noopener noreferrer" onClick={() => closeMenu()}>
            {item.label}
          </a>
        );
    }
  };

  return (
    <header
      key={`${pathname}-${restored}`}
      className={[
        styles.navbar,
        styles.enter,
        menu !== "closed" && styles.isOpen, // the panel: open, or folding away
        open && styles.isExpanded, // the trigger: "close" + X
        menu === "closing" && styles.isClosing,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.container}>
        <Link href={HOME} className={styles.logo} aria-label="Zahra — home" onClick={onLogoClick}>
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
          {/* Both labels share one spot and cross-fade; only the visible one is read out */}
          <span className={styles.triggerLabels}>
            <span className={styles.labelMenu} aria-hidden={open}>
              menu
            </span>
            <span className={styles.labelClose} aria-hidden={!open}>
              close
            </span>
          </span>
          {/* Menu Icon: two lines that turn into the X (Figma: Navbar-mobile Closed ↔ Open) */}
          <svg className={styles.menuIcon} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path className={styles.lineTop} d="M4 6H20" />
            <path className={styles.lineBottom} d="M4 18H20" />
          </svg>
        </button>
      </div>

      {/* Mobile: open menu (Figma Navbar-mobile, State=Open04) */}
      <nav
        id={menuId}
        className={styles.navMobile}
        aria-label="Main"
        hidden={menu === "closed"}
        inert={menu === "closing"}
      >
        <ul className={styles.navMobileList}>
          {navItems.map((item) => (
            <li key={item.label}>{renderLink(item, styles.navMobileLink)}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
