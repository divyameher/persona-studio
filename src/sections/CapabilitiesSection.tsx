import type { Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";
import { TagList } from "../components/TagList";

interface CapabilitiesSectionProps {
  portfolio: Portfolio;
}

export function CapabilitiesSection({
  portfolio,
}: CapabilitiesSectionProps) {
  const { capabilities: presentation } = portfolio.presentation;

  if (portfolio.capabilities.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="capabilities"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {portfolio.capabilities.map((capability) => (
          <article
            key={capability.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <h3 className="text-lg font-semibold">{capability.title}</h3>
            {capability.description && (
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {capability.description}
              </p>
            )}
            <TagList
              values={capability.skills}
              label={`${capability.title} skills`}
            />
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
