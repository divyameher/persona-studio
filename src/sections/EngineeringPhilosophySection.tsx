import type { Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";

interface EngineeringPhilosophySectionProps {
  portfolio: Portfolio;
}

export function EngineeringPhilosophySection({
  portfolio,
}: EngineeringPhilosophySectionProps) {
  const { engineeringPhilosophy } = portfolio.presentation;

  if (engineeringPhilosophy.principles.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="engineeringPhilosophy"
      sectionTitle={engineeringPhilosophy.sectionTitle}
      heading={engineeringPhilosophy.heading}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {engineeringPhilosophy.principles.map((principle) => (
          <article
            key={principle.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <h3 className="text-lg font-semibold">{principle.title}</h3>
            {principle.description && (
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {principle.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
