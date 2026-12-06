"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const HOME = "/";
/** When the exit has visually finished: content faded (0.6s) and the navbar's
 *  1.2s exit (same curve as its entrance, a strong ease-out) ~97% done. */
const LEAVE_MS = 700;

/**
 * Leaving the Home page for another page of the site (e.g. a case study),
 * MOTION.md › Page transitions:
 *   - the navbar moves up and fades out with exactly its entrance motion
 *     (Navbar.module.css), all other content simply fades out (globals.css);
 *   - then the next page opens, where the navbar and content enter as usual.
 * Driven by [data-page-leaving] on <html>. Only plain clicks on internal links
 * (not new-tab / modifier clicks, not #section links, not other sites).
 * Reduced motion: no exit, the page opens at once.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();

  // A new page is showing: clear the exit state. Layout effect = before the new
  // page is first painted. (With a normal effect the new navbar got one frame with
  // the exit still applied — fully visible, at rest — and then its entrance from
  // above: it looked like the navbar entered twice.)
  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-page-leaving");
  }, [pathname]);

  useEffect(() => {
    if (pathname !== HOME) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let leaving = false;
    let timer = 0;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (reducedMotion.matches) return; // let the link open normally

      e.preventDefault();
      e.stopPropagation();
      if (leaving) return;
      leaving = true;
      document.documentElement.setAttribute("data-page-leaving", "");
      timer = window.setTimeout(() => router.push(url.pathname + url.search + url.hash), LEAVE_MS);
    };

    // Capture phase on window: runs before the link's own (Next.js) click handling
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.clearTimeout(timer);
    };
  }, [pathname, router]);

  return null;
}
