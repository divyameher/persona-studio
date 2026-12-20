import { ArrowUpRight } from "lucide-react";
import type { Certification, Portfolio } from "../schemas/portfolio.types";
import { SectionFrame } from "../components/SectionFrame";

interface CertificationsSectionProps {
  portfolio: Portfolio;
}

function CertificationCard({ item }: { item: Certification }) {
  const details = (
    <>
      <h3 className="font-semibold">{item.name}</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">
        {[item.issuer, item.date].filter(Boolean).join(" · ")}
      </p>
    </>
  );

  return (
    <li className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      {item.url?.trim() ? (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="group flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <div>{details}</div>
          <ArrowUpRight
            aria-hidden="true"
            size={18}
            className="shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)]"
          />
        </a>
      ) : (
        details
      )}
    </li>
  );
}

export function CertificationsSection({
  portfolio,
}: CertificationsSectionProps) {
  const { certifications: presentation } = portfolio.presentation;

  if (portfolio.certifications.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="certifications"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <ul className="grid gap-4 md:grid-cols-2">
        {portfolio.certifications.map((item) => (
          <CertificationCard key={item.id} item={item} />
        ))}
      </ul>
    </SectionFrame>
  );
}
