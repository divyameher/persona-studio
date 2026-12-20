import type { Experience, Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";
import { TagList } from "../components/TagList";

interface ExperienceSectionProps {
  portfolio: Portfolio;
}

function formatDate(value: string | null, isCurrent: boolean): string {
  if (isCurrent) {
    return "Present";
  }
  if (!value) {
    return "";
  }

  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) {
    return value;
  }

  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1));
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function ExperienceCard({ item }: { item: Experience }) {
  const start = formatDate(item.startDate, false);
  const end = formatDate(item.endDate, item.isCurrent);
  const dateRange = [start, end].filter(Boolean).join(" – ");

  return (
    <article className="relative border-l border-[var(--border)] pb-10 pl-7 last:pb-0">
      <span className="absolute -left-[5px] top-1 size-[9px] rounded-full bg-[var(--accent)]" />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold">{item.role}</h3>
          <p className="mt-1 text-[var(--muted)]">{item.company}</p>
          {(item.location || item.employmentType) && (
            <p className="mt-1 text-sm text-[var(--muted)]">
              {[item.location, item.employmentType].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        {dateRange && (
          <p className="shrink-0 text-sm text-[var(--muted)]">{dateRange}</p>
        )}
      </div>
      {item.summary && (
        <p className="mt-4 max-w-3xl leading-7 text-[var(--muted)]">
          {item.summary}
        </p>
      )}
      {item.responsibilities.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--muted)]">
          {item.responsibilities.map((responsibility) => (
            <li key={responsibility} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
              />
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>
      )}
      <TagList values={item.technologies} label={`${item.role} technologies`} />
    </article>
  );
}

export function ExperienceSection({ portfolio }: ExperienceSectionProps) {
  const { experience: presentation } = portfolio.presentation;

  if (portfolio.experience.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="experience"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <div className="max-w-4xl">
        {portfolio.experience.map((item) => (
          <ExperienceCard key={item.id} item={item} />
        ))}
      </div>
    </SectionFrame>
  );
}
