// Core Stack — grouped skill tags. Fact-locked from PORTFOLIO_PLAN.md §6.
// `icon` values are lucide-react named exports (PORTFOLIO_PLAN §3 icon map).

export type LucideIconName =
  | "Code2"
  | "Layout"
  | "Server"
  | "Database"
  | "Cloud"
  | "Bot"
  | "Blocks"
  | "HardHat";

export interface SkillGroup {
  label: string;
  icon: LucideIconName;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    icon: "Code2",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Frontend",
    icon: "Layout",
    items: ["React", "Next.js 14/15", "Tailwind CSS", "React Native", "Flutter"],
  },
  {
    label: "Backend",
    icon: "Server",
    items: ["FastAPI", "Node.js", "REST APIs", "GraphQL", "Server Actions"],
  },
  {
    label: "Data",
    icon: "Database",
    items: ["PostgreSQL", "Supabase", "Redis", "Prisma ORM"],
  },
  {
    label: "Cloud & DevOps",
    icon: "Cloud",
    items: ["Vercel", "GitHub Actions", "Docker"],
  },
  {
    label: "AI & Vision",
    icon: "Bot",
    items: ["Gemini Vision API", "OCR"],
  },
  {
    label: "Blockchain / Web3",
    icon: "Blocks",
    items: ["Solana", "XRP / xrpl.js", "WebSockets", "DeFi Analytics"],
  },
  {
    label: "Construction & Real Estate",
    icon: "HardHat",
    items: [
      "Cost Estimation & BOQ Prep",
      "Material Take-offs",
      "Site Supervision",
      "Contract Administration",
      "PlanSwift",
      "Power BI",
      "Advanced Excel",
    ],
  },
];
