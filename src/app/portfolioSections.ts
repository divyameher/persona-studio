import type {
  Portfolio,
  PortfolioSection,
  PortfolioSectionId,
} from "../schemas/portfolio.types";

function hasSectionContent(
  id: PortfolioSectionId,
  portfolio: Portfolio,
): boolean {
  switch (id) {
    case "hero":
      return true;
    case "about":
      return (
        Boolean(portfolio.presentation.about.description?.trim()) ||
        portfolio.presentation.about.highlights.length > 0
      );
    case "capabilities":
      return portfolio.capabilities.length > 0;
    case "experience":
      return portfolio.experience.length > 0;
    case "projects":
      return portfolio.projects.length > 0;
    case "caseStudies":
      return portfolio.caseStudies.length > 0;
    case "education":
      return portfolio.education.length > 0;
    case "certifications":
      return portfolio.certifications.length > 0;
    case "engineeringPhilosophy":
      return portfolio.presentation.engineeringPhilosophy.principles.length > 0;
    case "contact":
      return (
        portfolio.presentation.contact.description.trim().length > 0 ||
        Boolean(portfolio.profile.email?.trim()) ||
        Boolean(portfolio.contact.availability?.trim()) ||
        Boolean(portfolio.contact.location?.trim()) ||
        Boolean(portfolio.contact.phone?.trim()) ||
        Boolean(portfolio.contact.linkedin?.trim())
      );
  }
}

export function getRenderableSections(
  portfolio: Portfolio,
): PortfolioSection[] {
  return portfolio.sections.filter(
    (section) => section.enabled && hasSectionContent(section.id, portfolio),
  );
}
