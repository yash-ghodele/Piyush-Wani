export type ResearchStatus =
  | "draft"
  | "submitted"
  | "under-review"
  | "accepted"
  | "published";

export type Profile = {
  name: string;
  fullName: string;
  displayName: string;
  monogram: string;
  descriptor: string;
  eyebrow: string;
  headline: string;
  heroSummary: string;
  introHeading: string;
  introTheme: string;
  introBody: string;
  shortBio: string;
  contactHeading: string;
  contactBody: string;
  portrait?: string;
  portraitAlt?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  orcidUrl?: string;
  location?: string;
};

export type InterestArea = {
  id: string;
  index: string;
  title: string;
  description: string;
  tag: string;
};

export type Education = {
  institution: string;
  department?: string;
  qualification: string;
  shortQualification: string;
  startYear?: number;
  endYear?: number;
  periodLabel: string;
  result?: string;
  resultNote?: string;
  location?: string;
};

export type ResearchItem = {
  title: string;
  slug: string;
  type: string;
  publisher?: string;
  status: ResearchStatus;
  statusLabel: string;
  statusLastVerified?: string;
  summary: string;
  scopeNotes: string[];
  authors?: string[];
  publicationDate?: string;
  externalUrl?: string;
  verificationNote?: string;
};

export type Experience = {
  slug: string;
  organization: string;
  role: string;
  category: "internship" | "employment" | "volunteering" | "other";
  period: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description: string;
  focusAreas: string[];
  responsibilities?: string[];
  contextNotes: string[];
  evidenceUrls?: string[];
};

export type MilestoneCategory =
  | "conference"
  | "certification"
  | "volunteering"
  | "summit"
  | "other";

export type Milestone = {
  id: string;
  title: string;
  organization?: string;
  date?: string;
  category: MilestoneCategory;
  participationType: string;
  description: string;
  evidenceUrl?: string;
};

export type SkillGroupData = {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    note?: string;
  }[];
};
