// Selected Work — project cards. Fact-locked from PORTFOLIO_PLAN.md §6.
// Only verified facts; no invented usage numbers. NDA/private work is described,
// never linked. `caseStudySlug` links a card to src/data/caseStudies.ts.

export interface Project {
  slug: string;
  name: string;
  role: string;
  period: string;
  /** Short card blurb. */
  summary: string;
  stack: string[];
  /** Live URL, or null for private / NDA work. */
  link: string | null;
  /** Display label for the link (e.g. bare domain). */
  linkLabel?: string;
  featured: boolean;
  /** True for NDA / confidential work — describe only, don't link. */
  confidential: boolean;
  /** Slug in caseStudies.ts, if this project has an expanded case study. */
  caseStudySlug?: string;
}

export const projects: Project[] = [
  {
    slug: "automation-studio",
    name: "Motion Studios · Automation Studio",
    role: "Co-Founder & CTO · Lead Developer",
    period: "2026 – Present",
    summary:
      "A commercial AI video production suite (native Windows desktop application + cloud web studio) that automates scripting, neural voiceovers, storyboard generation, and YouTube publishing from a single prompt.",
    stack: [
      "Python",
      "FastAPI",
      "Next.js 16",
      "TypeScript",
      "Supabase",
      "FFmpeg",
      "PyWebView",
    ],
    link: "https://www.motionstudios.cc",
    linkLabel: "motionstudios.cc",
    featured: true,
    confidential: false,
    caseStudySlug: "automation-studio",
  },
  {
    slug: "cryptonavi",
    name: "CryptoNavi",
    role: "Lead Developer & Founder",
    period: "Jan 2025 – Present",
    summary:
      "Founder product, live in production: a crypto analytics platform aggregating real-time data across 500+ blockchain projects, with a proprietary 5-pillar trust-scoring algorithm.",
    stack: ["Next.js 14", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    link: "https://cryptonaviapp.vercel.app",
    linkLabel: "cryptonaviapp.vercel.app",
    featured: true,
    confidential: false,
    caseStudySlug: "cryptonavi",
  },
  {
    slug: "pension-portal",
    name: "Pension Management Portal",
    role: "Full-Stack Developer (Contract) · Litehouse for Ondo State Government",
    period: "Nov 2025 – Jan 2026",
    summary:
      "Compliance-critical GovTech platform digitizing pension records, payment workflows, and reporting for thousands of Ondo State beneficiaries — with fraud prevention enforced at the database level.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Tailwind CSS",
      "Server Actions",
    ],
    link: "https://litehouse.ng/pms_site/",
    linkLabel: "litehouse.ng/pms_site",
    featured: false,
    confidential: false,
    caseStudySlug: "pension-portal",
  },
  {
    slug: "lead-discovery",
    name: "Autonomous Lead Discovery System",
    role: "Contract via ClientFlow AI (end-client confidential)",
    period: "Apr 2026",
    summary:
      "An autonomous pipeline that discovers and enriches business leads from public sources, built as a contract deliverable for a confidential end-client.",
    stack: ["Python", "FastAPI", "Google Places API", "BeautifulSoup", "Supabase"],
    link: null,
    featured: false,
    confidential: true,
  },
  {
    slug: "pumpradar",
    name: "PumpRadar",
    role: "Hackathon build",
    period: "Jan 2026",
    summary:
      "A hackathon build over public market APIs, with a fast, animated dashboard powered by Framer Motion.",
    stack: ["Next.js", "Vercel", "Framer Motion", "Public APIs"],
    link: "https://pumpradarr.vercel.app",
    linkLabel: "pumpradarr.vercel.app",
    featured: false,
    confidential: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
