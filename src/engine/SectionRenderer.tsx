import type { ReactNode } from "react";
import type {
  Portfolio,
  PortfolioSectionId,
} from "../schemas/portfolio.types";
import { HeroSection } from "../sections/HeroSection";
import { SectionIntro } from "../sections/SectionIntro";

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
    case "capabilities":
    case "experience":
    case "projects":
    case "caseStudies":
    case "education":
    case "certifications":
      return (
        <SectionIntro
          key={id}
          id={id}
          presentation={portfolio.presentation[id]}
        />
      );
    case "engineeringPhilosophy":
    case "contact":
      return (
        <SectionIntro
          key={id}
          id={id}
          presentation={portfolio.presentation[id]}
        />
      );
    default: {
      const exhaustiveCheck: never = id;
      return exhaustiveCheck;
    }
  }
}

export function SectionRenderer({ portfolio }: SectionRendererProps) {
  const enabledSectionIds = new Set(
    portfolio.sections
      .filter((section) => section.enabled)
      .map((section) => section.id),
  );

  return (
    <>
      {portfolio.sections.map((section) =>
        section.enabled
          ? renderSection(section.id, portfolio, enabledSectionIds)
          : null,
      )}
    </>
  );
}
