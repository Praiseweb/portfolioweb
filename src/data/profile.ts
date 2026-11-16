// Core identity + hero/about copy. Fact-locked from PORTFOLIO_PLAN.md §1, §4, §6.

export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  /** Cycled by the hero role-rotator. */
  roles: string[];
  /** Meta-description / hero subhead basis. */
  positioning: string;
  /** About / Identity section paragraph. */
  about: string;
  stats: Stat[];
  /** ID-badge component fields (PORTFOLIO_PLAN §4). */
  badge: {
    title: string;
    idLine: string;
    status: string;
  };
}

export const profile: Profile = {
  name: "Praise Fadero",
  roles: [
    "Co-Founder · Motion Studios",
    "Full-Stack Developer",
    "Quantity Surveyor",
    "PropTech Builder",
  ],
  positioning:
    "Full-stack developer & Co-Founder of Motion Studios with a Quantity Surveying background — builds AI engines, PropTech, GovTech, and financial-modeling systems that both engineers and real-world teams can rely on.",
  about:
    "I started out studying Quantity Surveying at FUTA, a discipline built entirely around measuring risk, cost, and structural integrity before anything gets built. I pivoted fully into software development, and that background didn't disappear — it changed materials. I still think in load-bearing structure and cost trade-offs; I just apply it to code, cloud infrastructure, and AI systems now. I've since co-founded Motion Studios (shipping an end-to-end commercial AI video studio across desktop and web), engineered a government pension platform, founded a live crypto analytics product, and built automated lead pipelines, all while staying fluent in the BOQ-and-site-supervision world I came from. I am passionate about building software that solves real-world problems and improves people's lives.",
  stats: [
    { value: "3+", label: "Years in production" },
    { value: "4.04", label: "CGPA — B.Tech, FUTA" },
    { value: "2", label: "Live founder products" },
    { value: "2", label: "Disciplines — Eng & Dev" },
  ],
  badge: {
    title: "Full-Stack Developer",
    idLine: "OPERATOR // PF-2026",
    status: "AVAILABLE",
  },
};
