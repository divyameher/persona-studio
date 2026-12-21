export const PORTFOLIO_SECTION_IDS = [
  "hero",
  "about",
  "capabilities",
  "experience",
  "projects",
  "caseStudies",
  "education",
  "certifications",
  "engineeringPhilosophy",
  "contact",
] as const;

export type PortfolioSectionId = (typeof PORTFOLIO_SECTION_IDS)[number];

export function isPortfolioSectionId(id: string): id is PortfolioSectionId {
  return PORTFOLIO_SECTION_IDS.some((sectionId) => sectionId === id);
}

export type ThemeMode = "light" | "dark";

export interface PortfolioTheme {
  defaultMode: ThemeMode;
  accent: string;
}

export interface PortfolioLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface PortfolioAction {
  label: string;
  target: string;
}

export interface PortfolioMeta {
  id: string;
  version: number;
  language: string;
  lastUpdated: string;
}

export interface PortfolioProfile {
  name: string;
  professionalTitle: string;
  location: string;
  profileImage?: string;
  profileImageAlt?: string;
  email?: string;
  socialLinks: PortfolioLink[];
}

export interface SectionPresentation {
  sectionTitle: string;
  heading: string;
  description?: string;
}

export interface Principle {
  title: string;
  description: string;
}

export interface NavigationPresentation {
  brandLabel: string;
  items: Array<{ label: string; target: string }>;
  showThemeToggle: boolean;
}

export interface HeroPresentation {
  eyebrow: string;
  headline: string;
  description: string;
  showProfileImage: boolean;
  primaryAction: PortfolioAction;
  secondaryAction: PortfolioAction;
  showSocialLinks: boolean;
  availabilityLabel?: string;
}

export interface PortfolioPresentation {
  theme: PortfolioTheme;
  navigation: NavigationPresentation;
  hero: HeroPresentation;
  about: SectionPresentation & {
    highlights: string[];
  };
  capabilities: SectionPresentation;
  experience: SectionPresentation;
  projects: SectionPresentation;
  caseStudies: SectionPresentation;
  education: SectionPresentation;
  certifications: SectionPresentation;
  engineeringPhilosophy: {
    sectionTitle: string;
    heading: string;
    principles: Principle[];
  };
  contact: {
    sectionTitle: string;
    heading: string;
    description: string;
  };
}

export interface PortfolioSection {
  id: PortfolioSectionId;
  enabled: boolean;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  location?: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  summary?: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  technologies: string[];
  featured: boolean;
  featuredImage?: string;
  featuredImageAlt?: string;
  links: Array<{ label: string; url: string }>;
}

export interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  role: string;
  duration?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  problem: string;
  context: string;
  approach: string[];
  technicalDecisions: string[];
  implementation: string[];
  outcomes: string[];
  technologies: string[];
  featured: boolean;
}

export interface Education {
  id: string;
  institution: string;
  qualification: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ContactPresentation {
  availability?: string;
  location?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

export interface Portfolio {
  meta: PortfolioMeta;
  profile: PortfolioProfile;
  presentation: PortfolioPresentation;
  sections: PortfolioSection[];
  capabilities: Capability[];
  experience: Experience[];
  projects: Project[];
  caseStudies: CaseStudy[];
  education: Education[];
  certifications: Certification[];
  contact: ContactPresentation;
}
