// Education & Certifications section. Fact-locked from PORTFOLIO_PLAN.md §1, §6.

export interface Education {
  degree: string;
  institution: string;
  grade: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export const education: Education = {
  degree: "B.Tech, Quantity Surveying",
  institution: "Federal University of Technology, Akure (FUTA)",
  grade: "4.04 CGPA",
};

export const certifications: Certification[] = [
  { name: "Propel Hedera Certification", issuer: "Hedera", year: "2025" },
  {
    name: "Software Engineering Program",
    issuer: "ALX",
    year: "2023",
  },
  {
    name: "Frontend Development",
    issuer: "freeCodeCamp",
    year: "2022",
  },
  {
    name: "Professional Soft Skills",
    issuer: "Jobberman",
    year: "2023",
  },
];
