/**
 * Site-wide content and links. Edit here, not in components.
 * The CV link is a placeholder until the real one is ready.
 */

export const site = {
  name: "Zahra",
  title: "Zahra — Product Designer",
  description:
    "Product designer making complicated products easier to live with, with most of her work in fintech.",
  /** Used by every Contact button/link (navbar, hero, footer) */
  email: "rastegarz13@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/zahra-rastegar-861753244/",
  cvUrl: "https://example.com/zahra-cv.pdf",
} as const;

export const mailtoHref = `mailto:${site.email}`;

/** IDs of the Home sections the navigation scrolls to. */
export const sectionIds = {
  work: "work",
  about: "about",
  contact: "contact",
} as const;

export type NavItem =
  /** Scrolls to a Home section (from other pages: opens Home at that section) */
  | { kind: "section"; label: string; sectionId: string }
  /** Opens the email app. `sectionId`: the Home section it stands for (navbar active state) */
  | { kind: "mailto"; label: string; href: string; sectionId?: string }
  /** External link, new tab. `accent` = "Seconary" type in Figma */
  | { kind: "external"; label: string; href: string; accent?: boolean };

export const navItems: NavItem[] = [
  { kind: "section", label: "Work", sectionId: sectionIds.work },
  { kind: "section", label: "About", sectionId: sectionIds.about },
  { kind: "mailto", label: "Contact", href: mailtoHref, sectionId: sectionIds.contact },
  { kind: "external", label: "Get CV", href: site.cvUrl, accent: true },
];
