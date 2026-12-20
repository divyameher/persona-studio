import { useEffect } from "react";
import type { Portfolio } from "../../schemas/portfolio.types";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { SectionRenderer } from "../../engine/SectionRenderer";

interface EditorialTemplateProps {
  portfolio: Portfolio;
}

export function EditorialTemplate({ portfolio }: EditorialTemplateProps) {
  useEffect(() => {
    document.title = `${portfolio.profile.name} | ${portfolio.profile.professionalTitle}`;
  }, [portfolio.profile.name, portfolio.profile.professionalTitle]);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header portfolio={portfolio} />
      <main id="main-content" tabIndex={-1}>
        <SectionRenderer portfolio={portfolio} />
      </main>
      <Footer portfolio={portfolio} />
    </div>
  );
}
