/**
 * Projects: home cards + case studies (BRIEF §6). A new project or case study
 * needs only a new entry here, no new component code. Card order = array order.
 */

/** A service line; `tablet` replaces the text on the tablet card only (narrower column). */
export type ProjectService = string | { text: string; tablet: string };

/**
 * Case study content (/work/[slug]). The page template renders whatever is here,
 * so a new case study needs only a new `caseStudy` entry, no component code.
 * Sections are added one at a time, in Figma order.
 */
export type CaseStudy = {
  /** Figma: Case Study Hero Section */
  hero: {
    /** Big page title (h1); the label above it is the project name, in capitals */
    title: string;
    /** Hero image: /images/<image>-desktop|tablet|mobile.webp */
    image: string;
    imageAlt: string;
    /** Disciplines Marquee: the tags that drift past under the image */
    disciplines: string[];
  };
  /**
   * Figma: Overview / Project Details Section — the facts row under the hero
   * (role, deliverables, team, year). Up to four, in this order.
   * `lines`: each entry starts on a new line, as in Figma; a long line still wraps.
   */
  details: { title: string; lines: string[] }[];
  /** Figma: Challenge Section — a narrative row (heading + rich text) */
  challenge: Narrative;
  /** Before / After comparisons, placed by `id` in the sections that show them */
  comparisons: Comparison[];
  /**
   * Figma: Solution Section — groups of content (Intro, Forms, Tables,
   * Dashboard, Design System), 84 / 120 / 160 apart; inside a group, items
   * are 56 / 80 / 120 apart (mobile / tablet / desktop).
   */
  solution: CaseStudyItem[][];
  /** Figma: Cross-Team Collaboration Section — items 56 / 80 / 120 apart */
  crossTeam: CaseStudyItem[];
  /** Figma: Design Handoff & Documentation Section */
  handoff: CaseStudyItem[];
  /** Figma: Outcome & Impact Section */
  outcome: CaseStudyItem[];
};

/** One item of a case study section (or of a Solution group), in order */
export type CaseStudyItem =
  | { type: "narrative"; narrative: Narrative }
  /** A Before / After comparison from `comparisons`, by id */
  | { type: "comparison"; id: string }
  /**
   * An image: /images/<image>-desktop|tablet|mobile.webp. On desktop "wide" is
   * 1104 (like the comparisons), "full" 1200; on tablet / mobile both fill.
   */
  | { type: "image"; image: string; imageAlt: string; width: "wide" | "full" }
  /**
   * A video: /videos/<src> (desktop); `tabletSrc` / `mobileSrc`: smaller copies
   * made for those screens (a size without one uses the next larger file).
   * `poster`: a still from it (the first frame, or a later
   * one when the first is empty), in /videos/. `frame`: "mockup" = in the
   * device mockup (Monyex Mockup, 1104 on desktop); "rounded" = on its own with
   * rounded corners (24 mobile / 28 tablet, desktop), `desktopWidth` wide on desktop.
   */
  | ({ type: "video"; src: string; tabletSrc?: string; mobileSrc?: string; poster: string; label: string } & (
      | { frame: "mockup" }
      | { frame: "rounded"; desktopWidth: number }
    ));

/** One side of a Before / After comparison */
export type ComparisonState = {
  /** Card heading on tablet / desktop */
  heading: string;
  /** Card heading on mobile (Figma Size=Small uses a shorter one) */
  shortHeading: string;
  /** /images/components/<image>-desktop|tablet|mobile.webp */
  image: string;
  imageAlt: string;
};

/** Figma: Moneyx … Comparison — a card with a Before / After toggle */
export type Comparison = {
  id: string;
  /** What is compared, for screen readers (e.g. "Forms") */
  name: string;
  before: ComparisonState;
  after: ComparisonState;
};

/**
 * A block of narrative text: a paragraph, a bulleted list, or a titled
 * paragraph (a bold title with its text right under it). Blocks are set a blank
 * line apart, except a list that follows a paragraph (the paragraph introduces
 * it, e.g. "…asked for:").
 */
export type NarrativeBlock = string | { list: string[] } | { title: string; text: string };

/** Figma: Website / Narrative row — heading + body */
export type Narrative = {
  heading: string;
  body: NarrativeBlock[];
};

export type Project = {
  slug: string;
  name: string;
  /** Only projects with a case study get a /work/[slug] page and a clickable card */
  hasCaseStudy: boolean;
  /** Required when hasCaseStudy is true */
  caseStudy?: CaseStudy;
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
    caseStudy: {
      hero: {
        title: "Redesigning a Complex Financial Accounting Platform around Faster, Simpler Workflows",
        image: "moneyx-cs-hero",
        imageAlt: "The redesigned Moneyx dashboard on a tablet, with a balance chart, a currency breakdown and recent transactions",
        disciplines: [
          "Workflow Redesign",
          "Interaction Design",
          "Design System",
          "Visual Redesign",
          "Component Design",
          "Developer Handoff",
        ],
      },
      details: [
        { title: "My Role", lines: ["Sole Product Designer", "Interaction Design, Visual Design, Design System"] },
        { title: "Deliverables", lines: ["Redesigned Workflows,", "High-Fidelity UI, Design System,", "Interactive Prototypes"] },
        { title: "Team", lines: ["Product Manager", "Product Owner", "Developers"] },
        { title: "Year", lines: ["2023-2025"] },
      ],
      challenge: {
        heading: "The Challenge: Simplifying a Financial Product When Complexity Can't Simply Be Removed",
        body: [
          "As Moneyx grew, its financial workflows became dense and hard to navigate. Forms mixed required transaction data with secondary actions. Tables were surrounded by filters, cards, and controls. Dashboards showed information users didn't need in their day-to-day work.",
          "Through feedback from the Product Owner and support channels, I identified recurring user needs:",
          {
            list: [
              "Simpler workflows",
              "No scrolling",
              "Keyboard-first interaction instead of the mouse",
              "More table data at a glance",
              "Fewer steps",
            ],
          },
          "Many users also had limited digital familiarity, so unnecessary interface complexity was harder for them to navigate.",
          "Most of what was on screen supported real financial operations, so the redesign had to reorganize and prioritize rather than remove.",
        ],
      },
      solution: [
        // Solutions Intro
        [
          {
            type: "image",
            image: "moneyx-cs-solution",
            imageAlt:
              "The redesigned Moneyx account page on a laptop: a compact account overview above a transfers table with filter chips and icon actions",
            width: "wide",
          },
          {
            type: "narrative",
            narrative: {
              heading: "The Solution: Making What Users Came For Obvious at First Glance",
              body: [
                "As the sole designer, I applied a consistent principle across Moneyx: making primary actions and essential information immediately clear, while keeping secondary actions and details accessible without competing for attention.",
                "I applied this approach across four key areas:",
                {
                  title: "01. Simplifying Forms & Workflows",
                  text: "I restructured form layouts, field order, and interactions to support faster data entry and eliminate scrolling.",
                },
                {
                  title: "02. Making Tables More Efficient",
                  text: "I reorganized filters, actions, and information cards to give tables more space and improve data visibility.",
                },
                {
                  title: "03. Refocusing Dashboards Around User Needs",
                  text: "I prioritized relevant financial information and activity trends over less useful content.",
                },
                {
                  title: "04. Building a Consistent Design System",
                  text: "I created shared design tokens and reusable components to establish consistency across the redesigned product.",
                },
              ],
            },
          },
        ],
        // Forms Solution Section
        [
          { type: "comparison", id: "forms" },
          {
            type: "narrative",
            narrative: {
              heading: "01 — Simplifying Complex Forms",
              body: [
                "Moneyx forms had become increasingly crowded with input fields, controls, and secondary actions, making transaction flows harder to follow.",
                "Users frequently repeated these operations and needed faster data entry, keyboard navigation, and forms that required no scrolling. They also needed access to supporting controls without losing focus on the primary task.",
                {
                  title: "Designing for Speed, Clarity, and Focus",
                  text: "I restructured the form layouts to give primary fields and actions greater visual priority. More generous whitespace reduced visual distractions and helped users stay focused on the task at hand. Field order and keyboard navigation were optimized for continuous data entry, and every form was reorganized to fit on a single screen.",
                },
                "I also refined supporting components to reduce clutter without sacrificing functionality. Large status cards became more compact and contextual, while secondary controls were integrated into relevant fields or redesigned as smaller, purpose-built components.",
              ],
            },
          },
          {
            type: "image",
            image: "moneyx-cs-currency-exchange",
            imageAlt:
              "The redesigned currency exchange form: buy and sell currencies and amounts in one converter-style block, with an exchange rate field and a calculator button",
            width: "wide",
          },
          {
            type: "narrative",
            narrative: {
              heading: "Currency Exchange — Bringing a Familiar Pattern to a Complex Workflow",
              body: [
                "The original interface separated currency exchange into two sections: Buy Currency and Sell Currency. Switching tabs changed their order, but users still had to complete both, making the flow less intuitive.",
                "I brought all four transaction inputs into a single form, using the familiar structure of a currency converter while preserving the flexibility Moneyx users needed. Unlike a conventional converter, users could enter both currencies and both amounts independently, rather than relying on a fixed conversion rate.",
                "The system calculated the resulting exchange rate and validated it against an acceptable range, alerting users when the entered amounts fell outside it. Alternatively, a calculator button allowed users to enter the rate directly and automatically calculate the sell amount.",
              ],
            },
          },
        ],
        // Tables Solution Section
        [
          { type: "comparison", id: "tables" },
          {
            type: "narrative",
            narrative: {
              heading: "02 — Making Tables More Efficient",
              body: [
                "Moneyx relied on data-heavy tables across its financial modules. As the product grew, filters, actions, and information cards took up more space, limiting data visibility. Wide tables also required frequent horizontal scrolling.",
                "The challenge was to keep essential controls accessible while giving the data more room.",
                {
                  title: "Designing Around the Data",
                  text: "I reorganized table interfaces to prioritize data visibility without sacrificing access to essential controls.",
                },
                "Filters moved into a popover within the search field, with applied filters displayed as removable chips. Frequently used actions remained visible as icon buttons, while secondary actions were grouped under a More menu. Tooltips clarified icon actions without adding permanent labels.",
                "I also made information cards more compact and introduced Table Settings, allowing users to choose visible columns and change their order to reduce horizontal scrolling.",
              ],
            },
          },
          {
            type: "video",
            // 1294px source: desktop and tablet share it; phones get a 930px copy (3× of 310)
            src: "Table prototype.mp4",
            mobileSrc: "Table prototype-mobile.mp4",
            poster: "Table prototype-poster.webp",
            frame: "mockup",
            label:
              "Prototype of the redesigned customer account page: opening an account from the customer list, expanding the compact account overview, switching its currency, and hovering table rows to see other currencies",
          },
          {
            type: "narrative",
            narrative: {
              heading: "A Closer Look: Customer Accounts",
              body: [
                "Large information cards were a recurring issue across Moneyx. In the Customer Account Status list, two separate cards displayed account status and recent settlements across multiple currencies, leaving limited room for account records.",
                {
                  title: "A More Compact Account Overview",
                  text: "I combined both cards into one compact overview, showing the selected currency by default. A currency chip allowed users to switch currencies, while an expandable view provided access to additional details.",
                },
                {
                  title: "Contextual Currency Information",
                  text: "I also introduced a hover interaction that updated the overview based on the currency of the hovered table row, allowing users to review other currencies without changing their selection or navigating elsewhere.",
                },
              ],
            },
          },
        ],
        // Dashboard Solution Section
        [
          { type: "comparison", id: "dashboard" },
          {
            type: "narrative",
            narrative: {
              heading: "03 — Refocusing the Dashboard Around User Needs",
              body: [
                "The previous dashboard was overloaded with large information cards and charts, forcing users to scroll through content that wasn't always relevant to their daily work.",
                "Working with the Product Owner, I gathered user feedback to identify which information mattered most. I reorganized the dashboard to prioritize key financial indicators and activity trends, using a segmented control to switch between data views. Supporting information was grouped into smaller sections, with content and controls adapted to users' roles and reporting needs.",
                "The result was a more focused dashboard, making essential information easier to find and understand.",
              ],
            },
          },
        ],
        // Design System Section
        [
          {
            type: "image",
            image: "moneyx-cs-design-system",
            imageAlt:
              "Pages of the Moneyx design system: color and typography foundations, icon button states, form field variants and breadcrumb variants",
            width: "full",
          },
          {
            type: "narrative",
            narrative: {
              heading: "04 — Building a Consistent Design System",
              body: [
                "As the redesign progressed, I introduced new components and custom UI patterns while refining existing elements to establish a consistent visual language across Moneyx.",
                "I built a design system from the ground up, defining tokens for colors, typography, and spacing, and developing a reusable component library with variants and interaction states, including custom compound components and product-specific patterns.",
                "The design system evolved alongside the redesign, allowing components to adapt to real product requirements while maintaining consistency across the platform.",
              ],
            },
          },
        ],
      ],
      crossTeam: [
        {
          type: "video",
          // Original 2218px on desktop; 1508 (2× of 754) on tablet, 1026 (3× of 342) on phones
          src: "Moneyx Collaboration Motion.mp4",
          tabletSrc: "Moneyx Collaboration Motion-tablet.mp4",
          mobileSrc: "Moneyx Collaboration Motion-mobile.mp4",
          poster: "Moneyx Collaboration Motion-poster.webp",
          frame: "rounded",
          desktopWidth: 1110,
          label:
            "Animation of the team workflow: the Product Manager and Product Owner feed the Moneyx sprint board in Jira, and tasks such as the Maknak feature and the sidebar component are assigned to the designer",
        },
        {
          type: "narrative",
          narrative: {
            heading: "Cross-Team Collaboration",
            body: [
              "We worked in Agile sprints, with tasks tracked in Jira. Tasks were assigned by the Product Owner or Product Manager, sometimes with input from developers. As the sole designer, I translated requirements into design solutions, iterated with the PO/PM until approval, and collaborated with developers through annotations and direct discussions to support implementation.",
            ],
          },
        },
      ],
      handoff: [
        {
          type: "image",
          image: "moneyx-cs-design-system",
          imageAlt:
            "Pages of the Moneyx design documentation: color and typography foundations, icon button states, form field variants and breadcrumb variants",
          width: "full",
        },
        {
          type: "narrative",
          narrative: {
            heading: "Design Handoff & Documentation",
            body: [
              "To support a consistent implementation, I prepared design documentation covering core visual guidelines, including colors and typography. Components were organized with their variants and interaction states, while screens included the necessary annotations and specifications to help developers translate designs into the product.",
            ],
          },
        },
      ],
      outcome: [
        {
          type: "narrative",
          narrative: {
            heading: "Impact & Reflection",
            body: [
              "The redesign brought greater clarity and consistency to Moneyx. Forms became easier to navigate, tables made better use of available space, and dashboards focused on information relevant to users' daily tasks.",
              "The Product Owner also shared positive user feedback, with users finding the updated interfaces simpler and more comfortable to use.",
              "Working on Moneyx strengthened my ability to balance user needs, operational requirements, and design consistency across a complex financial product. It also gave me experience working across different layers of product design, from individual interactions to broader workflows and the design system.",
            ],
          },
        },
      ],
      comparisons: [
        {
          id: "forms",
          name: "Forms",
          before: {
            heading: "Crowded Forms, Interrupted Workflows",
            shortHeading: "Form Complexity",
            image: "moneyx-cs-forms-before",
            imageAlt:
              "The old bank transaction form: one long page that mixes the transaction fields with account balance tables and secondary options",
          },
          after: {
            heading: "Faster Input, Clearer Workflows",
            shortHeading: "Faster Input",
            image: "moneyx-cs-forms-after",
            imageAlt:
              "The redesigned bank transaction form: the required fields in one compact block, with attachments and the submit button below",
          },
        },
        {
          id: "tables",
          name: "Tables",
          before: {
            heading: "Limited Table Visibility",
            shortHeading: "Limited Visibility",
            image: "moneyx-cs-tables-before",
            imageAlt:
              "The old account statement: summary tables and filters stacked above a transactions table that shows only a few rows",
          },
          after: {
            heading: "More Room for Data",
            shortHeading: "More Data",
            image: "moneyx-cs-tables-after",
            imageAlt:
              "The redesigned account statement: a slim summary line and a compact toolbar, leaving most of the screen to the transactions table",
          },
        },
        {
          id: "dashboard",
          name: "Dashboard",
          before: {
            heading: "Cluttered Dashboard, Irrelevant Information",
            shortHeading: "Data Noise",
            image: "moneyx-cs-dashboards-before",
            imageAlt:
              "The old dashboard: profit and loss charts, a debtors chart, a cheque status chart and a recent activity table on one long page",
          },
          after: {
            heading: "The Numbers That Matter",
            shortHeading: "Key Metrics",
            image: "moneyx-cs-dashboards-after",
            imageAlt:
              "The redesigned dashboard: the total balance and a balance trend chart on top, with top debtors, transaction counts and daily totals below",
          },
        },
      ],
    },
  },
  {
    slug: "maknak",
    name: "Maknak",
    hasCaseStudy: false,
    card: {
      description: "Designing a Grocery Shopping Experience Around Affordable Essential Bundles",
      outcome: "Launched as a dedicated experience within Maknak, from browsing to delivery",
      year: "2025",
      role: "Product Designer",
      services: ["End-to-End Flow", "Mobile UI", "Design System", "Visual Identity"],
      image: "maknak-card",
      imageAlt: "Maknak grocery bundles screen on a phone",
      background: "maknak-card-bg",
      // Figma (mobile card, added 8 Dec): #707682 at 15% over the image, as on Barqarar
      mobileFill: "rgb(112 118 130 / 0.15)",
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

export type CaseStudyProject = Project & { caseStudy: CaseStudy };

export const caseStudies = projects.filter((p): p is CaseStudyProject => p.hasCaseStudy && !!p.caseStudy);
