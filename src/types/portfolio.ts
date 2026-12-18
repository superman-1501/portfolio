export interface NavItem {
  label: string;
  href: string;
}

export interface HeroPreviewCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  metricTag: string;
  variant: "ivory" | "navy" | "slate" | "blue";
  position: "left-outer" | "left-inner" | "right-inner" | "right-outer";
}

export interface PortfolioIdentity {
  name: string;
  brandWordmark: string;
  brandName: string;
  roleTitle: string;
  roleSubLabel: string;
  location: string;
  credentialBadge: string;
  experienceSummary: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroDescription: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string | null;
  resumePath: string;
  portraitSrc: string | null;
}

export interface SkillGroup {
  id: "adobe" | "martech" | "software" | "ai";
  label: string;
  description: string;
  skills: string[];
}

export interface ExperienceEngagement {
  id: string;
  index: string;
  title: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  featured?: boolean;
}

export interface ProjectSummary {
  slug: string;
  index: string;
  category: string;
  title: string;
  stack: string[];
  summary: string;
  isPersonalDemo?: boolean;
}
