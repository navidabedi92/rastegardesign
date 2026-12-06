/** Home page copy (Figma: Home – Desktop / Tablet / Mobile). */

export const hero = {
  // Two visual lines; screen readers get one sentence (see `headingLabel`)
  headingLine1: "MAKING SENSE OF",
  headingLine2: "MESSY SYSTEMS",
  headingLabel: "Making sense of messy systems",
  intro:
    "Hello there, I'm Zahra — a product designer with 3 years of experience making complicated products easier to live with. Most of my work so far has been in fintech, where complexity is pretty much the default.",
  contactButton: "Contact Me",
  sayHello: "SAY HELLO",
  avatarAlt: "Portrait of Zahra",
};

export const workSection = {
  title: "Recent Works",
  cardLabels: {
    outcome: "Outcome",
    year: "Year",
    role: "Role",
    services: "Services",
  },
  /** Cursor over a card (Figma: Project Hover2): with / without a case study */
  cursor: {
    view: "View",
    soon: "Coming soon",
  },
  /** Read out after the name of a card without a case study (the cursor is visual only) */
  comingSoonNote: "(case study coming soon)",
};

/** About Section — About Intro and Work Experience (Figma: About Section). */
export const about = {
  intro:
    "I'm Zahra, a product designer who found her way to design through process engineering. My engineering background taught me to think in systems and flows, while I’ve always been curious about how people experience those systems — how they understand them, navigate them, and make sense of them. That’s what keeps me drawn to product design, especially products with lots of moving parts.",
  profilePhoto: {
    image: "profile-photo",
    alt: "Portrait of Zahra in a light shirt against a dark brick wall",
  },
  /** Visual Marquee: the photo row behind the profile photo.
      Decorative, so screen readers skip these photos (empty alt text). */
  // Photos 1–5 loop endlessly. (Figma's photo 6 was a copy of photo 5 for its
  // prototype loop; the code repeats the set itself, so it isn't used.)
  photos: ["about-photo-01", "about-photo-02", "about-photo-03", "about-photo-04", "about-photo-05"],
};

export const workExperience = {
  label: ".work experience",
  entries: [
    {
      period: "2023-2025",
      company: "Ariyana",
      position: "Product Designer",
      description:
        "At Ariyana, I designed digital products across fintech, accounting, and communication, working on three products — Moneyx, Maknak, and Barqarar. My work ranged from redesigning complex financial experiences and building a design system from scratch to designing new features and taking products from requirements to final prototypes.",
    },
    {
      period: "2025-2026",
      company: "DocSpot",
      position: "Freelance Product Designer",
      description:
        "I designed the UX for DocSpot, a doctor discovery and appointment booking platform, as a client project across a website and a mobile app. I worked from early research and defining user needs through mid-fidelity wireframes and a prototype for usability testing.",
    },
  ],
};

export type ExperienceEntryData = (typeof workExperience.entries)[number];

/** About Section — My Stacks. Each item links to the tool's website (BRIEF §5). */
export const myStacks = {
  title: "My Stacks",
  description: "Commitment to staying updated with the latest design trends and techniques",
  /** Two columns in Figma: [Figma, Jira] and [Illustrator, Claude Code] */
  columns: [
    [
      { name: "Figma", description: "Interaction Design Tool", icon: "/icons/figma.svg", href: "https://www.figma.com" },
      { name: "Jira", description: "Task & Workflow Tracking", icon: "/icons/jira.svg", href: "https://www.atlassian.com/software/jira" },
    ],
    [
      { name: "Illustrator", description: "Graphic Design Tool", icon: "/icons/illustrator.svg", href: "https://www.adobe.com/products/illustrator.html" },
      { name: "Claude Code", description: "AI Coding Tools", icon: "/icons/claude-code.svg", href: "https://claude.com/product/claude-code" },
    ],
  ],
  /** Read by screen readers after each item's name */
  newTabLabel: "(opens in a new tab)",
};

export type StackItemData = (typeof myStacks.columns)[number][number];

/** About Section — Testimonial */
export const testimonial = {
  title: "A Note From a Former Manager",
  description: "A perspective from someone I had the opportunity to work with.",
  quote:
    "If I had to describe working with Zahra in three words, I would say: committed, innovative, and precise. Zahra's contributions have changed our product in the best possible way. The comfort and smoothness that our users experience are thanks to Zahra.",
  author: {
    name: "Fayyaz",
    role: "Co-Founder (Ariyana)",
    // No photo for now (permission not confirmed). To show one, add e.g.
    // photo: "/images/testimonial-avatar.webp", photoAlt: "Fayyaz"
    // and its entry in scripts/images.manifest.mjs.
  } as TestimonialAuthor,
};

export type TestimonialAuthor = {
  name: string;
  role: string;
  /** Optional: without it the card shows name and role only */
  photo?: string;
  photoAlt?: string;
};
