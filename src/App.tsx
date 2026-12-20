import { useEffect } from "react";
import { activePortfolio } from "./app/activePortfolio";
import { ActionLink } from "./components/ActionLink";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { SocialLinks } from "./components/SocialLinks";
import { ThemeProvider } from "./theme/ThemeProvider";

function EditorialApp() {
  const portfolio = activePortfolio;
  const hero = portfolio.presentation.hero;

  useEffect(() => {
    document.title = `${portfolio.profile.name} | ${portfolio.profile.professionalTitle}`;
  }, [portfolio.profile.name, portfolio.profile.professionalTitle]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Header portfolio={portfolio} />
      <main>
        <section
          id="hero"
          className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl items-center px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="max-w-4xl">
            {hero.eyebrow && (
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                {hero.eyebrow}
              </p>
            )}
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              {hero.headline}
            </h1>
            {hero.description && (
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                {hero.description}
              </p>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              {hero.primaryAction.label && (
                <ActionLink
                  href={`#${hero.primaryAction.target}`}
                  variant="primary"
                >
                  {hero.primaryAction.label}
                </ActionLink>
              )}
              {hero.secondaryAction.label && (
                <ActionLink href={`#${hero.secondaryAction.target}`}>
                  {hero.secondaryAction.label}
                </ActionLink>
              )}
            </div>
            {hero.showSocialLinks && (
              <SocialLinks
                links={portfolio.profile.socialLinks}
                className="mt-7"
              />
            )}
          </div>
        </section>
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider
      defaultMode={activePortfolio.presentation.theme.defaultMode}
      accent={activePortfolio.presentation.theme.accent}
      portfolioId={activePortfolio.meta.id}
    >
      <EditorialApp />
    </ThemeProvider>
  );
}

export default App;