// Site-wide config: nav, assets, availability. Section ids are the single
// source for both the nav links and the <section id="…"> anchors.

export interface NavItem {
  label: string;
  href: string;
}

export interface ResumeLink {
  label: string;
  description: string;
  src: string;
}

/** Two résumés, for two audiences (PORTFOLIO_PLAN §8). */
export const resumes: ResumeLink[] = [
  {
    label: "PropTech & Construction CV",
    description: "Hybrid — dev + quantity surveying",
    src: "/resume/praise-fadero-proptech-cv.pdf",
  },
  {
    label: "Developer Résumé",
    description: "Full-stack, strictly tech",
    src: "/resume/praise-fadero-developer-resume.pdf",
  },
];

export const siteConfig = {
  name: "Praise Fadero",
  /** Short logo mark. */
  monogram: "PF",
  url: "https://www.praisefadero.dev",
  headshotSrc: "/headshot.jpg",
  availability: {
    label: "AVAILABLE",
    detail: "Co-Founder @ Motion Studios · Open to full-stack & PropTech roles",
  },
} as const;

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
