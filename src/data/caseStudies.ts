// Expanded case-study bodies for the "Read case study" modal (CASE_STUDIES.md).
// Prose converted to first person to match the site's About voice; every fact
// preserved. The author-only "Note for you, Praise" asides are intentionally
// excluded (internal, not public).

export interface CaseStudyHighlight {
  title: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Role · period · url line. */
  meta: string;
  link?: string;
  overview: string;
  problem: string;
  approach: string;
  highlights: CaseStudyHighlight[];
  stack: string[];
  whyItMatters: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "cryptonavi",
    title: "CryptoNavi",
    meta: "Lead Full-Stack Developer & Founder · Jan 2025 – Present · cryptonaviapp.vercel.app",
    link: "https://cryptonaviapp.vercel.app",
    overview:
      "CryptoNavi is a crypto analytics platform I architected and shipped solo — not a contract deliverable, a founder product still running in production today. It aggregates real-time data across 500+ blockchain projects and multiple chains, built to help investors cut through noise with an objective trust signal instead of hype.",
    problem:
      "Crypto markets move fast and are thick with projects that look credible on the surface but fall apart under scrutiny — inactive GitHub repos, thin liquidity, unverifiable teams. Manually cross-referencing CoinGecko, GitHub activity, and DeFi protocol data for every project doesn't scale for an individual investor. CryptoNavi exists to do that cross-referencing automatically, at volume.",
    approach:
      "I engineered a proprietary 5-pillar trust scoring algorithm that processes 8,000+ data points per project, pulled from CoinGecko, GitHub, and DeFiLlama APIs. Rather than a single popularity metric, the score triangulates signals across multiple independent sources — the kind of layered verification that's hard to game with a single fake metric.",
    highlights: [
      {
        title: "Data pipeline",
        body: "Rate-limited cron jobs pull and refresh data across three external APIs without hitting rate limits or serving stale scores.",
      },
      {
        title: "Performance",
        body: "Multi-layer caching plus Next.js Server Components got the app to sub-1-second load times — critical when users are checking data mid-decision.",
      },
      {
        title: "Persistence",
        body: "Supabase (PostgreSQL) handles storage for a dataset spanning 500+ tracked projects, refreshed continuously.",
      },
      {
        title: "Full ownership",
        body: "Architecture, algorithm design, data engineering, frontend, and deployment — all one person, end to end.",
      },
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Server Actions",
      "Vercel",
    ],
    whyItMatters:
      "This is my strongest proof that I can own a product, not just a ticket — it's live, it's mine, and it demanded the same rigor as my contract work: cost/benefit thinking about which data sources are worth the API budget, risk assessment for when a source goes down, and structural design for a scoring system that holds up under scrutiny. That's the Quantity Surveying instinct applied to software architecture.",
  },
  {
    slug: "pension-portal",
    title: "Pension Management Portal",
    meta: "Full-Stack Developer (Contract) · Litehouse for Ondo State Government · Nov 2025 – Jan 2026 · litehouse.ng/pms_site",
    link: "https://litehouse.ng/pms_site/",
    overview:
      "A government-facing platform built to digitize pension records, payment workflows, and reporting for thousands of Ondo State beneficiaries — moving a paper-and-process-heavy system into something reliable, secure, and usable by non-technical users.",
    problem:
      "Government pension administration typically runs on manual documentation — a system where identity verification depends on physical paperwork, is vulnerable to fraud, and is slow to reconcile. On top of that, the end users of a public-facing portal like this are often elderly pensioners with low digital literacy, which most government digitization projects underestimate or ignore.",
    approach:
      "I didn't just move paper records into a database — I architected a secure pensioner identity verification system that eliminated manual document fraud risks by enforcing data integrity at the database level, rather than relying on downstream manual checks. On the front end, the public portal was built mobile-responsive and accessible by design, specifically optimized for elderly users rather than defaulting to a generic modern web-app UI.",
    highlights: [
      {
        title: "Data integrity by design",
        body: "Fraud prevention built into the database schema and verification logic itself, not bolted on as a manual review step.",
      },
      {
        title: "Accessibility-first UI",
        body: "Built for a user base that skews elderly and less digitally fluent — larger touch targets, clear flows, minimal cognitive load, not the dense dashboard pattern common in admin tools.",
      },
      {
        title: "Compliance-critical security",
        body: "Strict data security protocols protecting sensitive government and personal information throughout.",
      },
      {
        title: "Domain crossover",
        body: "My Quantity Surveying background — years of working inside government-adjacent documentation, compliance, and contract administration — directly shaped how I modeled the financial and identity workflows. This wasn't a developer guessing how government pension paperwork works; it was informed by having actually worked inside that world.",
      },
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "Tailwind CSS",
      "Server Actions",
    ],
    whyItMatters:
      "This is the project that makes my hybrid positioning concrete instead of just claimed. Anyone can say they understand government workflows — I shipped a compliance-critical system serving thousands of real beneficiaries, and my construction/QS background is why I got the nuances right: documentation rigor, fraud-risk thinking, and working inside bureaucratic constraints.",
  },
];

export const caseStudyBySlug = (slug: string): CaseStudy | undefined =>
  caseStudies.find((c) => c.slug === slug);
