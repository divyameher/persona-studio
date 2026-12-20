import {
  isPortfolioSectionId,
  type Portfolio,
  type PortfolioSectionId,
} from "../schemas/portfolio.types";
import { ActionLink } from "../components/ActionLink";
import { SocialLinks } from "../components/SocialLinks";
import { ProfilePortrait } from "./ProfilePortrait";

interface HeroSectionProps {
  portfolio: Portfolio;
  enabledSectionIds: ReadonlySet<PortfolioSectionId>;
}

export function HeroSection({
  portfolio,
  enabledSectionIds,
}: HeroSectionProps) {
  const { hero } = portfolio.presentation;
  const primaryTargetEnabled =
    isPortfolioSectionId(hero.primaryAction.target) &&
    enabledSectionIds.has(hero.primaryAction.target);
  const secondaryTargetEnabled =
    isPortfolioSectionId(hero.secondaryAction.target) &&
    enabledSectionIds.has(hero.secondaryAction.target);

  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl scroll-mt-24 items-center px-5 py-16 sm:px-8 sm:py-24"
    >
      <div
        className={`grid w-full items-center gap-12 ${
          hero.showProfileImage && portfolio.profile.profileImage
            ? "lg:grid-cols-[minmax(0,1fr)_18rem]"
            : ""
        }`}
      >
        <div className="max-w-4xl">
          {hero.eyebrow && (
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
              {hero.eyebrow}
            </p>
          )}
          <h1 className="text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          {hero.description && (
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              {hero.description}
            </p>
          )}
          {(primaryTargetEnabled || secondaryTargetEnabled) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {primaryTargetEnabled && hero.primaryAction.label && (
                <ActionLink
                  href={`#${hero.primaryAction.target}`}
                  variant="primary"
                >
                  {hero.primaryAction.label}
                </ActionLink>
              )}
              {secondaryTargetEnabled && hero.secondaryAction.label && (
                <ActionLink href={`#${hero.secondaryAction.target}`}>
                  {hero.secondaryAction.label}
                </ActionLink>
              )}
            </div>
          )}
          {hero.showSocialLinks && (
            <SocialLinks
              links={portfolio.profile.socialLinks}
              className="mt-7"
            />
          )}
        </div>
        {hero.showProfileImage && (
          <ProfilePortrait profile={portfolio.profile} />
        )}
      </div>
    </section>
  );
}
