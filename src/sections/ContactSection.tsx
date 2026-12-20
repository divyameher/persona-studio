import type { Portfolio } from "../schemas/portfolio.types";
import { ActionLink } from "../components/ActionLink";
import { SectionFrame } from "../components/SectionFrame";

interface ContactSectionProps {
  portfolio: Portfolio;
}

export function ContactSection({ portfolio }: ContactSectionProps) {
  const { contact } = portfolio.presentation;
  const availability =
    portfolio.contact.availability ||
    portfolio.presentation.hero.availabilityLabel;
  const email = portfolio.profile.email?.trim();

  return (
    <SectionFrame
      id="contact"
      sectionTitle={contact.sectionTitle}
      heading={contact.heading}
      description={contact.description}
    >
      <div className="flex flex-col items-start gap-5">
        {availability && (
          <p className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
            {availability}
          </p>
        )}
        {email && contact.ctaLabel && (
          <ActionLink href={`mailto:${email}`} variant="primary">
            {contact.ctaLabel}
          </ActionLink>
        )}
      </div>
    </SectionFrame>
  );
}
