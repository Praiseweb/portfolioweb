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
    slug: "automation-studio",
    title: "Motion Studios · Automation Studio",
    meta: "Co-Founder & CTO · 2026 – Present · motionstudios.cc",
    link: "https://www.motionstudios.cc",
    overview:
      "Automation Studio is a commercial, production-grade video creation platform built for creators and digital studios. It combines a native Windows desktop engine (offline-capable, zero-subscription media processing via FFmpeg) with a cloud-grounded Web Studio to guide creators from a single idea to a fully rendered and published YouTube video in minutes.",
    problem:
      "Faceless video creation typically forces creators to juggle 4–5 disjointed tools: writing scripts in ChatGPT, generating audio in ElevenLabs, prompting image models, assembling timelines in Premiere or CapCut, and manually uploading to YouTube. The friction causes creator burnout and breaks brand consistency across long runs.",
    approach:
      "Marcus-Bello Rex and I co-founded Motion Studios to solve the entire workflow end-to-end. As CTO and Lead Developer, I architected a hybrid system: a lightweight, high-performance desktop application running on a local FastAPI engine packaged inside PyWebView, coupled with a full Next.js/Supabase cloud studio. The system orchestrates LLM script generation, multi-engine voiceover synthesis (including Fish Audio and Edge TTS), character consistency sheets, automated shot timing, and direct YouTube Data API publishing with YouTube AI compliance checks.",
    highlights: [
      {
        title: "Hybrid desktop + cloud architecture",
        body: "Local FastAPI engine with PyWebView for fast native rendering on Windows, backed by a cloud-synchronized Web Studio on Supabase and Vercel.",
      },
      {
        title: "Multi-engine voiceover & audio alignment",
        body: "Integrated multi-tier voice generation with sentence-level syllabic timing, word-level audio alignment, and zero-cost catalog previews.",
      },
      {
        title: "End-to-end publishing pipeline",
        body: "Full YouTube OAuth token handling, automated metadata generation, thumbnail prompt synthesis, and compliance checks respecting 2026 YouTube AI disclosure rules.",
      },
      {
        title: "Robust local & cloud security",
        body: "Windows DPAPI-encrypted token and credential storage locally, combined with PostgreSQL row-level security and HMAC-verified webhooks.",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "Next.js 16",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "FFmpeg",
      "PyWebView",
      "Tailwind CSS",
    ],
    whyItMatters:
      "Motion Studios represents full-cycle technical leadership — from low-level systems programming and video encoding pipelines to product design, cloud infrastructure, and commercial billing. It proves the ability to co-found, architect, and ship a complex, multi-platform product used by real paying creators.",
  },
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
