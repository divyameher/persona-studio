import type { Portfolio } from "../schemas/portfolio.types";
import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SectionFrame } from "../components/SectionFrame";

interface ContactSectionProps {
  portfolio: Portfolio;
}

export function ContactSection({ portfolio }: ContactSectionProps) {
  const { contact } = portfolio.presentation;
  const availability =
    portfolio.contact.availability ||
    portfolio.presentation.hero.availabilityLabel;
  const email = portfolio.contact.email?.trim() || portfolio.profile.email?.trim();
  const phone = portfolio.contact.phone?.trim();
  const location = portfolio.contact.location?.trim();
  const linkedin = portfolio.contact.linkedin?.trim();
  const github = portfolio.contact.github?.trim();
  const portfolioUrl = portfolio.contact.portfolio?.trim();

  return (
    <SectionFrame
      id="contact"
      sectionTitle={contact.sectionTitle}
      heading={contact.heading}
      description={contact.description}
    >
      <div className="flex flex-col items-start gap-6">
        {availability && (
          <p className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
            {availability}
          </p>
        )}
        <dl className="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
          {location && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <MapPin aria-hidden="true" className="size-4 text-[var(--accent)]" />
                Location
              </dt>
              <dd className="mt-2 text-sm text-[var(--foreground)]">{location}</dd>
            </div>
          )}
          {email && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <Mail aria-hidden="true" className="size-4 text-[var(--accent)]" />
                Email
              </dt>
              <dd className="mt-2">
                <a className="break-all text-sm text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent)]" href={`mailto:${email}`}>
                  {email}
                </a>
              </dd>
            </div>
          )}
          {phone && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <Phone aria-hidden="true" className="size-4 text-[var(--accent)]" />
                Phone
              </dt>
              <dd className="mt-2">
                <a className="text-sm text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent)]" href={`tel:${phone}`}>
                  {phone}
                </a>
              </dd>
            </div>
          )}
          {(linkedin || github || portfolioUrl) && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <Globe aria-hidden="true" className="size-4 text-[var(--accent)]" />
                Online
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2 text-sm">
                {linkedin && (
                  <a className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--border)] px-3 text-[var(--foreground)] transition hover:border-[var(--accent)]" href={linkedin} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" className="size-4" />
                    LinkedIn
                  </a>
                )}
                {github && (
                  <a className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--border)] px-3 text-[var(--foreground)] transition hover:border-[var(--accent)]" href={github} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" className="size-4" />
                    GitHub
                  </a>
                )}
                {portfolioUrl && (
                  <a className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--border)] px-3 text-[var(--foreground)] transition hover:border-[var(--accent)]" href={portfolioUrl} target="_blank" rel="noreferrer">
                    <Globe aria-hidden="true" className="size-4" />
                    Portfolio
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
      </div>
    </SectionFrame>
  );
}
