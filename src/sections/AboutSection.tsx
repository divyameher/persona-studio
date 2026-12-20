import type { Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";

interface AboutSectionProps {
  portfolio: Portfolio;
}

export function AboutSection({ portfolio }: AboutSectionProps) {
  const { about } = portfolio.presentation;

  return (
    <SectionFrame
      id="about"
      sectionTitle={about.sectionTitle}
      heading={about.heading}
      description={about.description}
    >
      {about.highlights.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {about.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm leading-6"
            >
              {highlight}
            </li>
          ))}
        </ul>
      )}
    </SectionFrame>
  );
}
