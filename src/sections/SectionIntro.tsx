import type { PortfolioSectionId } from "../schemas/portfolio.types";
import { SectionHeading } from "../components/SectionHeading";

interface SectionIntroProps {
  id: Exclude<PortfolioSectionId, "hero">;
  presentation: {
    sectionTitle: string;
    heading: string;
    description?: string;
  };
}

export function SectionIntro({ id, presentation }: SectionIntroProps) {
  return (
    <section
      id={id}
      className="border-t border-[var(--border)] px-5 py-20 scroll-mt-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={presentation.sectionTitle}
          heading={presentation.heading}
          description={presentation.description}
        />
      </div>
    </section>
  );
}
