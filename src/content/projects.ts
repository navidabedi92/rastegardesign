/**
 * Projects: home cards + case studies (BRIEF §6). A new project or case study
 * needs only a new entry here, no new component code. Card order = array order.
 */

/** A service line; `tablet` replaces the text on the tablet card only (narrower column). */
export type ProjectService = string | { text: string; tablet: string };

export type Project = {
  slug: string;
  name: string;
  /** Only projects with a case study get a /work/[slug] page and a clickable card */
  hasCaseStudy: boolean;
  card: {
    description: string;
    outcome: string;
    year: string;
    role: string;
    services: ProjectService[];
    /** Image in the middle of the card: /images/<image>-desktop|tablet|mobile.webp */
    image: string;
    imageAlt: string;
    /** Blurred card background: /images/<background>.webp (one file for all sizes) */
    background: string;
    /**
     * Mobile only: an extra colour fill laid over the background image (under the
     * dark noise layer), any CSS colour. Figma adds one where the stretched image
     * would otherwise melt into the page background at the card's bottom edge.
     */
    mobileFill?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "moneyx",
    name: "Moneyx",
    hasCaseStudy: true,
    card: {
      description: "Redesigning a Complex Financial Accounting Platform Around Everyday Workflows",
      outcome: "Made daily workflows faster and clearer, as reported by the product owner",
      year: "2023-2025",
      role: "Product Designer",
      services: [{ text: "Workflow Redesign", tablet: "Flow Redesign" }, "Design System", "Prototyping", "Visual Redesign"],
      image: "moneyx-card",
      imageAlt: "Moneyx accounting dashboard on a tablet",
      background: "moneyx-card-bg",
    },
  },
  {
    slug: "maknak",
    name: "Maknak",
    hasCaseStudy: false,
    card: {
      description: "Designing a Grocery Shopping Experience Around Affordable Essential Bundles",
      outcome: "Launched as a standalone experience inside Maknak, from browsing to delivery",
      year: "2025",
      role: "Product Designer",
      services: ["End-to-End Flow", "Mobile UI", "Design System", "Visual Identity"],
      image: "maknak-card",
      imageAlt: "Maknak grocery bundles screen on a phone",
      background: "maknak-card-bg",
    },
  },
  {
    slug: "barqarar",
    name: "Barqarar",
    hasCaseStudy: false,
    card: {
      description:
        "Designing an International Calling App Around Clear Credit Purchases, Balance Management, and Transfers",
      outcome: "Designed a new app from concept to launch",
      year: "2023",
      role: "Product Designer",
      services: ["UX Flows", "Mobile UI", "Transaction Flow", "Visual Identity"],
      image: "barqarar-card",
      imageAlt: "Barqarar calling app screens on two phones",
      background: "barqarar-card-bg",
      // Figma (mobile card): #707682 at 15% over the image, so the card's bottom
      // edge stays visible against the page
      mobileFill: "rgb(112 118 130 / 0.15)",
    },
  },
];

export const caseStudies = projects.filter((p) => p.hasCaseStudy);
