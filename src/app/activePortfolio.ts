import meherPortfolio from "../portfolios/meher.json";
import type {
  Portfolio,
  PortfolioSectionId,
  ThemeMode,
} from "../schemas/portfolio.types";

function asThemeMode(mode: string): ThemeMode {
  if (mode !== "light" && mode !== "dark") {
    throw new Error(`Unsupported theme mode: ${mode}`);
  }

  return mode;
}

function asSectionId(id: string): PortfolioSectionId {
  const supportedIds: readonly PortfolioSectionId[] = [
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
  ];

  if (!supportedIds.includes(id as PortfolioSectionId)) {
    throw new Error(`Unsupported portfolio section ID: ${id}`);
  }

  return id as PortfolioSectionId;
}

export const activePortfolio = {
  ...meherPortfolio,
  presentation: {
    ...meherPortfolio.presentation,
    theme: {
      ...meherPortfolio.presentation.theme,
      defaultMode: asThemeMode(
        meherPortfolio.presentation.theme.defaultMode,
      ),
    },
  },
  sections: meherPortfolio.sections.map((section) => ({
    ...section,
    id: asSectionId(section.id),
  })),
} satisfies Portfolio;

export function validatePortfolioSections(
  sections: Portfolio["sections"],
): void {
  const seen = new Set<PortfolioSectionId>();

  for (const section of sections) {
    if (seen.has(section.id)) {
      throw new Error(`Duplicate portfolio section ID: ${section.id}`);
    }
    seen.add(section.id);
  }
}

validatePortfolioSections(activePortfolio.sections);
