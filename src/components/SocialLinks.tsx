import type { PortfolioLink } from "../schemas/portfolio.types";
import { ExternalLink } from "lucide-react";

interface SocialLinksProps {
  links: PortfolioLink[];
  className?: string;
}

export function SocialLinks({ links, className = "" }: SocialLinksProps) {
  const usableLinks = links.filter((link) => link.url.trim().length > 0);

  if (usableLinks.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Social links" className={`flex flex-wrap gap-2 ${className}`}>
      {usableLinks.map((link) => {
        return (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--border)] px-4 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ExternalLink aria-hidden="true" size={16} />
          {link.label}
        </a>
        );
      })}
    </nav>
  );
}
