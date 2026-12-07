import type { SkillGroupData } from "@/types/portfolio";

export const skillGroups: SkillGroupData[] = [
  {
    id: "research-communication",
    title: "Research & Communication",
    description: "Scientific reading, structured writing, and collaboration.",
    items: [
      {
        name: "Literature research & article writing",
        note: "Applied in academic coursework and review manuscript preparation",
      },
      {
        name: "Scientific communication & teamwork",
        note: "Developed through academic presentations, conferences, and SDG initiatives",
      },
    ],
  },
  {
    id: "analytical-digital",
    title: "Analytical & Digital",
    description: "Structured analysis, digital reach, and documentation fluency.",
    items: [
      {
        name: "Data analysis",
        note: "Interpreting structured academic and scientific information",
      },
      {
        name: "Search Engine Optimization (SEO)",
        note: "Content structure and digital discoverability",
      },
      {
        name: "Government Certified in English Typing (40 WPM)",
        note: "Certified typing proficiency listed on baseline résumé",
      },
    ],
  },
  {
    id: "professional-presentation",
    title: "Professional & Presentation",
    description: "Visual communication, planning, and structured problem-solving.",
    items: [
      {
        name: "Business pitch deck designing & graphic design",
        note: "Structuring concise narrative, visual slides, and freelance design",
      },
      {
        name: "Problem-solving & project management",
        note: "Applied in student initiatives and campus presentations",
      },
    ],
  },
];
