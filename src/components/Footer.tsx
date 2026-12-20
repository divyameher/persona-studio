import type { Portfolio } from "../schemas/portfolio.types";
import { SocialLinks } from "./SocialLinks";

interface FooterProps {
  portfolio: Portfolio;
}

export function Footer({ portfolio }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-[var(--muted)]">
          {portfolio.profile.name}
        </p>
        <SocialLinks links={portfolio.profile.socialLinks} />
      </div>
    </footer>
  );
}
