import type { Education, Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";

interface EducationSectionProps {
  portfolio: Portfolio;
}

function EducationCard({ item }: { item: Education }) {
  const dateRange = [item.startDate, item.endDate].filter(Boolean).join(" – ");

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold">{item.qualification}</h3>
          <p className="mt-1 text-[var(--muted)]">{item.institution}</p>
          {item.fieldOfStudy && (
            <p className="mt-1 text-sm text-[var(--muted)]">
              {item.fieldOfStudy}
            </p>
          )}
        </div>
        {dateRange && (
          <p className="text-sm text-[var(--muted)]">{dateRange}</p>
        )}
      </div>
    </article>
  );
}

export function EducationSection({ portfolio }: EducationSectionProps) {
  const { education: presentation } = portfolio.presentation;

  if (portfolio.education.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="education"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {portfolio.education.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </div>
    </SectionFrame>
  );
}
