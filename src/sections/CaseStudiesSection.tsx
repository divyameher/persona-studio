import type { CaseStudy, Portfolio } from "../schemas/portfolio.types";
import { PortfolioImage } from "../components/PortfolioImage";
import { SectionFrame } from "../components/SectionFrame";
import { TagList } from "../components/TagList";

interface CaseStudiesSectionProps {
  portfolio: Portfolio;
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  const nonEmptyItems = items.filter((item) => item.trim().length > 0);

  if (nonEmptyItems.length === 0) {
    return null;
  }

  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-2 space-y-2 text-sm leading-6 text-[var(--muted)]">
        {nonEmptyItems.map((item, index) => (
          <li key={`${item}-${index}`} className="flex gap-3">
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const groups = [
    { title: "Approach", items: study.approach },
    { title: "Technical decisions", items: study.technicalDecisions },
    { title: "Implementation", items: study.implementation },
    { title: "Outcomes", items: study.outcomes },
  ];

  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <PortfolioImage
        src={study.featuredImage}
        alt={study.featuredImageAlt || study.title}
        className="aspect-[16/7] w-full border-b border-[var(--border)] object-cover"
      />
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-semibold sm:text-2xl">{study.title}</h3>
          <p className="text-sm text-[var(--muted)]">
            {[study.role, study.duration].filter(Boolean).join(" · ")}
          </p>
        </div>
        {study.summary && (
          <p className="mt-3 leading-7 text-[var(--muted)]">{study.summary}</p>
        )}
        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          {study.problem.trim() && (
            <div className="rounded-xl border border-[var(--border)] p-5">
              <h4 className="text-sm font-semibold">Problem</h4>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {study.problem}
              </p>
            </div>
          )}
          {study.context.trim() && (
            <div className="rounded-xl border border-[var(--border)] p-5">
              <h4 className="text-sm font-semibold">Context</h4>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {study.context}
              </p>
            </div>
          )}
        </div>
        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          {groups.map((group) => (
            <DetailList key={group.title} {...group} />
          ))}
        </div>
        <TagList values={study.technologies} label={`${study.title} technologies`} />
      </div>
    </article>
  );
}

export function CaseStudiesSection({ portfolio }: CaseStudiesSectionProps) {
  const { caseStudies: presentation } = portfolio.presentation;

  if (portfolio.caseStudies.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="caseStudies"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <div className="space-y-5">
        {portfolio.caseStudies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </SectionFrame>
  );
}
