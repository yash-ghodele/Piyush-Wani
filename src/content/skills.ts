import type { SkillGroupData } from "@/types/portfolio";

export const skillGroups: SkillGroupData[] = [
  {
    id: "research-communication",
    title: "Research & Communication",
    description: "Scientific reading, writing, and collaboration.",
    items: [
      {
        name: "Literature research & article writing",
        note: "Academic coursework and review manuscripts",
      },
      {
        name: "Scientific communication & teamwork",
        note: "Conferences, presentations, and SDG initiatives",
      },
    ],
  },
  {
    id: "analytical-digital",
    title: "Analytical & Digital",
    description: "Data analysis, SEO, and certified documentation speed.",
    items: [
      {
        name: "Data analysis",
        note: "Structured academic and scientific interpretation",
      },
      {
        name: "Search Engine Optimization (SEO)",
        note: "Content structure and digital discoverability",
      },
      {
        name: "Government Certified in English Typing (40 WPM)",
      },
    ],
  },
  {
    id: "professional-presentation",
    title: "Professional & Presentation",
    description: "Visual storytelling and project execution.",
    items: [
      {
        name: "Business pitch deck designing & graphic design",
        note: "Slide architecture and freelance visual design",
      },
      {
        name: "Problem-solving & project management",
        note: "Student initiatives and event coordination",
      },
    ],
  },
];
