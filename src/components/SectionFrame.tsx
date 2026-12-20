import type { ReactNode } from "react";
import type { PortfolioSectionId } from "../schemas/portfolio.types";
import { SectionHeading } from "./SectionHeading";

interface SectionFrameProps {
  id: Exclude<PortfolioSectionId, "hero">;
  sectionTitle: string;
  heading: string;
  description?: string;
  children: ReactNode;
}

export function SectionFrame({
  id,
  sectionTitle,
  heading,
  description,
  children,
}: SectionFrameProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-[var(--border)] px-5 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={sectionTitle}
          heading={heading}
          description={description}
        />
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
