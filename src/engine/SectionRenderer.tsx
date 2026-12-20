import type { ReactNode } from "react";
import type {
  Portfolio,
  PortfolioSectionId,
} from "../schemas/portfolio.types";
import { getRenderableSections } from "../app/portfolioSections";
import { AboutSection } from "../sections/AboutSection";
import { CapabilitiesSection } from "../sections/CapabilitiesSection";
import { CaseStudiesSection } from "../sections/CaseStudiesSection";
import { CertificationsSection } from "../sections/CertificationsSection";
import { ContactSection } from "../sections/ContactSection";
import { EducationSection } from "../sections/EducationSection";
import { EngineeringPhilosophySection } from "../sections/EngineeringPhilosophySection";
import { ExperienceSection } from "../sections/ExperienceSection";
import { HeroSection } from "../sections/HeroSection";
import { ProjectsSection } from "../sections/ProjectsSection";

interface SectionRendererProps {
  portfolio: Portfolio;
}

function renderSection(
  id: PortfolioSectionId,
  portfolio: Portfolio,
  enabledSectionIds: ReadonlySet<PortfolioSectionId>,
): ReactNode {
  switch (id) {
    case "hero":
      return (
        <HeroSection
          key={id}
          portfolio={portfolio}
          enabledSectionIds={enabledSectionIds}
        />
      );
    case "about":
      return <AboutSection key={id} portfolio={portfolio} />;
    case "capabilities":
      return <CapabilitiesSection key={id} portfolio={portfolio} />;
    case "experience":
      return <ExperienceSection key={id} portfolio={portfolio} />;
    case "projects":
      return <ProjectsSection key={id} portfolio={portfolio} />;
    case "caseStudies":
      return <CaseStudiesSection key={id} portfolio={portfolio} />;
    case "education":
      return <EducationSection key={id} portfolio={portfolio} />;
    case "certifications":
      return <CertificationsSection key={id} portfolio={portfolio} />;
    case "engineeringPhilosophy":
      return <EngineeringPhilosophySection key={id} portfolio={portfolio} />;
    case "contact":
      return <ContactSection key={id} portfolio={portfolio} />;
    default: {
      const exhaustiveCheck: never = id;
      return exhaustiveCheck;
    }
  }
}

export function SectionRenderer({ portfolio }: SectionRendererProps) {
  const sections = getRenderableSections(portfolio);
  const enabledSectionIds = new Set(
    sections.map((section) => section.id),
  );

  return (
    <>
      {sections.map((section) =>
        renderSection(section.id, portfolio, enabledSectionIds),
      )}
    </>
  );
}
