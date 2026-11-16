// Contact section links. Phone number intentionally omitted from the public
// site (PORTFOLIO_PLAN §5 item 9 — spam risk; keep for direct outreach only).

export type LucideIconName = "Mail" | "Linkedin" | "Github" | "Twitter";

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: LucideIconName;
}

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "faderopraise18@gmail.com",
    href: "mailto:faderopraise18@gmail.com",
    icon: "Mail",
  },
  {
    label: "X (Twitter)",
    value: "@praisefad",
    href: "https://x.com/praisefad",
    icon: "Twitter",
  },
  {
    label: "LinkedIn",
    value: "in/fadero-praise",
    href: "https://www.linkedin.com/in/fadero-praise",
    icon: "Linkedin",
  },
  {
    label: "GitHub",
    value: "praiseweb",
    href: "https://github.com/praiseweb",
    icon: "Github",
  },
];
