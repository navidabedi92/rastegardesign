/**
 * Site-wide content and links. Edit here, not in components.
 */

export const site = {
  /** Full name: browser tabs and search results (people search for "Zahra Rastegar") */
  name: "Zahra Rastegar",
  title: "Zahra Rastegar — Product Designer",
  description:
    "Product designer making complicated products easier to live with, with most of her work in fintech.",
  /** Used by every Contact button/link (navbar, hero, footer) */
  email: "rastegarz13@gmail.com",
  /**
   * The site's public address, without a slash at the end — e.g.
   * "https://zahrarastegar.com". Used for link previews (LinkedIn, WhatsApp…),
   * sitemap.xml and robots.txt. Fill in once the domain is bought, then rebuild.
   * See DEPLOY.md.
   */
  url: "https://rastegardesign.com",
  linkedinUrl: "https://www.linkedin.com/in/zahra-rastegar-861753244/",
  /** "Get CV": the resume PDF in public/ (source: resume/resume.html), opens in a new tab */
  cvUrl: "/Zahra-Rastegar-Resume.pdf",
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
  /** Opens the email app. An action, not a place: never shown as selected (8 Dec) */
  | { kind: "mailto"; label: string; href: string }
  /** External link, new tab. `accent` = "Seconary" type in Figma */
  | { kind: "external"; label: string; href: string; accent?: boolean };

export const navItems: NavItem[] = [
  { kind: "section", label: "Work", sectionId: sectionIds.work },
  { kind: "section", label: "About", sectionId: sectionIds.about },
  { kind: "mailto", label: "Contact", href: mailtoHref },
  { kind: "external", label: "Get CV", href: site.cvUrl, accent: true },
];
