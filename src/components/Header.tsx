import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { getRenderableSections } from "../app/portfolioSections";
import type {
  Portfolio,
  PortfolioSectionId,
} from "../schemas/portfolio.types";
import { isPortfolioSectionId } from "../schemas/portfolio.types";
import { useTheme } from "../theme/useTheme";

interface HeaderProps {
  portfolio: Portfolio;
}

export function Header({ portfolio }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();
  const renderableSections = getRenderableSections(portfolio);
  const enabledSectionIds = new Set<PortfolioSectionId>(
    renderableSections.map((section) => section.id),
  );
  const navigationItems = portfolio.presentation.navigation.items.filter(
    (item) =>
      isPortfolioSectionId(item.target) && enabledSectionIds.has(item.target),
  );
  const brandTarget = renderableSections[0]?.id;

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_88%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        {brandTarget ? (
          <a
            href={`#${brandTarget}`}
            className="text-base font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {portfolio.presentation.navigation.brandLabel}
          </a>
        ) : (
          <span className="text-base font-bold tracking-tight">
            {portfolio.presentation.navigation.brandLabel}
          </span>
        )}

        <div className="flex items-center gap-2">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {navigationItems.map((item) => (
              <a
                key={`${item.label}-${item.target}`}
                href={`#${item.target}`}
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {portfolio.presentation.navigation.showThemeToggle && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-sm transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" size={18} strokeWidth={1.8} />
              ) : (
                <Moon aria-hidden="true" size={18} strokeWidth={1.8} />
              )}
            </button>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border)] lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" size={20} strokeWidth={1.8} />
            ) : (
              <Menu aria-hidden="true" size={20} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="border-t border-[var(--border)] px-5 py-4 lg:hidden"
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {navigationItems.map((item) => (
            <a
              key={`${item.label}-${item.target}`}
              href={`#${item.target}`}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center border-b border-[var(--border)] py-3 text-sm font-medium last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
