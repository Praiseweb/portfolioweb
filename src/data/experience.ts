// Experience Timeline — reverse-chronological, all roles. Fact-locked from
// PORTFOLIO_PLAN.md §6. Construction roles are kept deliberately — they're the
// differentiator. NDA client names are withheld (category "dev", nda: true).

export type RoleCategory = "dev" | "construction";

export interface ExperienceEntry {
  role: string;
  org: string;
  period: string;
  category: RoleCategory;
  /** True when the client is under NDA — described generically, no names. */
  nda?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    role: "Co-Founder & CTO · Lead Developer",
    org: "Motion Studios",
    period: "2026 – Present",
    category: "dev",
  },
  {
    role: "Full-Stack Developer (Contract)",
    org: "Litehouse / Ondo State Government",
    period: "Nov 2025 – Jan 2026",
    category: "dev",
  },
  {
    role: "Lead Full-Stack Developer & Founder",
    org: "CryptoNavi",
    period: "Jan 2025 – Present",
    category: "dev",
  },
  {
    role: "Mobile Application Developer (Contract)",
    org: "Various Clients",
    period: "2024 – Present",
    category: "dev",
    nda: true,
  },
  {
    role: "Site Supervisor",
    org: "Fendini Homes, Lagos",
    period: "Mar 2025 – Dec 2025",
    category: "construction",
  },
  {
    role: "Backend Developer (Contract)",
    org: "Dotnexus Tech",
    period: "Jan 2025 – Aug 2025",
    category: "dev",
  },
  {
    role: "Frontend Developer (Contract)",
    org: "Freshly Crudo",
    period: "Jun 2025 – Aug 2025",
    category: "dev",
  },
  {
    role: "Site Supervisor & QS Intern",
    org: "Basilica Limited",
    period: "Oct 2023 – Feb 2024",
    category: "construction",
  },
];
