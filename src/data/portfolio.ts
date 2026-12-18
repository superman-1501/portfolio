import type {
  CertificationItem,
  ExperienceEngagement,
  HeroPreviewCard,
  NavItem,
  PortfolioIdentity,
  ProjectSummary,
  SkillGroup,
} from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export const IDENTITY: PortfolioIdentity = {
  name: "Prem Mule",
  brandWordmark: "prem.",
  brandName: "AbTrax",
  roleTitle: "Senior Software Engineer",
  roleSubLabel: "Martech Developer",
  location: "Pune, India",
  credentialBadge: "Adobe Certified Expert – Adobe Journey Optimizer Developer Expert",
  experienceSummary: "2+ years of professional experience",
  heroHeadlineLine1: "I engineer intelligent",
  heroHeadlineLine2: "customer experiences.",
  heroDescription:
    "Building connected customer journeys through Adobe Experience Platform, Journey Optimizer, enterprise marketing automation, and intelligent engineering.",
  email: "muleprem777@gmail.com",
  linkedinUrl: "https://linkedin.com/in/prem-mule",
  githubUrl: null, // Placeholder until provided
  resumePath: "/resume/Prem_Mule_Resume.pdf",
  portraitSrc: null, // Placeholder until real photograph is provided
};

export const HERO_PREVIEW_CARDS: HeroPreviewCard[] = [
  {
    id: "preview-xdm",
    eyebrow: "ABTRAX · ARCHITECTURE",
    title: "XDM Schema & RTCDP Flow",
    subtitle: "Event-driven profiles & consent-aware activation",
    metricTag: "AEP / XDM",
    variant: "ivory",
    position: "left-outer",
  },
  {
    id: "preview-jhia",
    eyebrow: "AI ENGINEERING · 01",
    title: "Journey Health Intelligence",
    subtitle: "Hybrid rule + LLM validation with verbatim evidence",
    metricTag: "LangChain · AJO",
    variant: "navy",
    position: "left-inner",
  },
  {
    id: "preview-migration",
    eyebrow: "ENTERPRISE · MIGRATION",
    title: "SFMC → AJO Transformation",
    subtitle: "AMPscript to Handlebars & reusable AJO fragments",
    metricTag: "CAPGEMINI",
    variant: "slate",
    position: "right-inner",
  },
  {
    id: "preview-cert",
    eyebrow: "CERTIFIED CREDENTIAL",
    title: "Adobe Journey Optimizer",
    subtitle: "Developer Expert · Event & Personalization Systems",
    metricTag: "ACE · EXPERT",
    variant: "blue",
    position: "right-outer",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "adobe",
    label: "Adobe Ecosystem",
    description: "Enterprise customer data, orchestration, and cross-channel delivery platforms.",
    skills: [
      "Adobe Journey Optimizer",
      "Adobe Experience Platform",
      "RTCDP",
      "Adobe Campaign Standard",
      "Salesforce Marketing Cloud",
    ],
  },
  {
    id: "martech",
    label: "Marketing Engineering",
    description: "Schema modeling, event triggers, reusable modular templates, and release QA.",
    skills: [
      "Journey Orchestration",
      "Event-Based Triggers",
      "XDM Data Modeling",
      "Audience Segmentation",
      "Dynamic Personalization",
      "Email Template Engineering",
      "AJO Fragments",
      "QA and Seed Testing",
    ],
  },
  {
    id: "software",
    label: "Software Engineering",
    description: "Full-stack systems, APIs, relational/document stores, and UI engineering.",
    skills: [
      "Java",
      "Spring Boot",
      "JavaScript",
      "React.js",
      "Node.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "SQL",
      "MySQL",
      "MongoDB",
      "Git",
    ],
  },
  {
    id: "ai",
    label: "AI Engineering",
    description: "Hybrid LLM validation pipelines, document parsing, and marketing intelligence.",
    skills: [
      "LangChain",
      "LLM Integration",
      "Rule-Based Validation",
      "Document Processing",
      "AI-Powered Analytics",
    ],
  },
];

export const CAPGEMINI_EXPERIENCE = {
  company: "Capgemini",
  role: "Senior Software Engineer (Martech Developer)",
  period: "September 2024 – Present",
  engagements: [
    {
      id: "sfmc-ajo",
      index: "01",
      title: "SFMC → Adobe Journey Optimizer Migration – Global Investment Management Client",
      period: "December 2025 – Present",
      highlights: [
        "Led requirement-gathering and solution-design sessions with client stakeholders",
        "SFMC email template and multi-step journey migration",
        "AMPscript to AJO fragments and real-time event trigger transformation",
        "AEP XDM schema alignment, audience qualification, and profile activation",
        "Converted batch-trigger workflows into event-driven AJO journeys",
        "End-to-end QA: Litmus rendering, seed testing, and data-mapping verification",
      ],
    },
    {
      id: "campaign-planner",
      index: "02",
      title: "Internal Martech Product Development – Campaign Planner",
      period: "August 2025 – December 2025",
      highlights: [
        "Built reusable React UI components",
        "Integrated backend APIs and data pipelines into campaign-planning dashboards",
      ],
    },
    {
      id: "acs-implementation",
      index: "03",
      title: "Adobe Campaign Standard – Client Implementation & Optimization",
      period: "March 2025 – July 2025",
      highlights: [
        "SQL segmentation queries and BI file-processing logic",
        "Bulk ingestion and automated deployment workflows using campaign ROI metrics",
        "Reusable delivery templates for dynamic personalization at scale",
        "Delivered production-ready campaign framework for ongoing runs",
      ],
    },
  ] satisfies ExperienceEngagement[],
};

export const SELECTED_PROJECTS: ProjectSummary[] = [
  {
    slug: "jhia",
    index: "01",
    category: "AI ENGINEERING · MARTECH",
    title: "Journey Health Intelligence Agent (JHIA)",
    stack: ["Python", "FastAPI", "LangChain", "React", "Adobe Journey Optimizer"],
    summary:
      "AI-powered journey intelligence solution with a hybrid rule-based + LLM extraction pipeline that parses structure-agnostic BRDs and compares intended behavior with AJO/CJA performance to surface root causes, impact analysis, and verbatim-validated recommendations.",
  },
  {
    slug: "bank-onboarding",
    index: "02",
    category: "PERSONAL ENGINEERING DEMONSTRATION",
    title: "Bank Customer Onboarding",
    stack: ["Adobe Experience Platform", "Adobe Journey Optimizer", "XDM"],
    summary:
      "End-to-end personal engineering demonstration covering XDM schemas, datasets, identity strategy, event ingestion, audience qualification, personalization, and consent-aware journey orchestration.",
    isPersonalDemo: true,
  },
  {
    slug: "sfmc-to-ajo-migration",
    index: "03",
    category: "ENTERPRISE MIGRATION ARCHITECTURE",
    title: "SFMC to AJO Migration Engineering",
    stack: ["SFMC", "AMPscript", "Handlebars", "Adobe Journey Optimizer", "XDM"],
    summary:
      "Structured transformation across email templates, AMPscript-to-Handlebars personalization, fragment modularization, data mapping, event-triggered journeys, and migration QA.",
  },
  {
    slug: "caresconnect",
    index: "04",
    category: "FULL-STACK APPLICATION",
    title: "CareConnect – Health Management System",
    stack: ["React", "Node.js", "Express"],
    summary:
      "Health management system featuring patient registration and authentication, appointment scheduling, messaging, and an administrative dashboard to manage appointments, admins, and doctors.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ajo-expert",
    title: "Adobe Certified Expert – Adobe Journey Optimizer Developer Expert",
    issuer: "Adobe",
    featured: true,
  },
  {
    id: "java-scaler",
    title: "Mastering Java Fundamentals (Jul 2024)",
    issuer: "Scaler",
  },
  {
    id: "react-hackerrank",
    title: "ReactJS (Jul 2024)",
    issuer: "HackerRank",
  },
];

export const EDUCATION = {
  degree: "B.E. Electronics and Telecommunication Engineering",
  institution: "Dr. D. Y. Patil Institute of Technology, Pimpri",
  cgpa: "9.35/10",
  period: "2020–2024",
};
