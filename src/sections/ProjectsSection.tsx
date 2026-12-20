import { ArrowUpRight } from "lucide-react";
import type { Portfolio, Project } from "../schemas/portfolio.types";
import { PortfolioImage } from "../components/PortfolioImage";
import { SectionFrame } from "../components/SectionFrame";
import { TagList } from "../components/TagList";

interface ProjectsSectionProps {
  portfolio: Portfolio;
}

function ProjectCard({ project }: { project: Project }) {
  const links = project.links.filter((link) => link.url.trim().length > 0);

  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <PortfolioImage
        src={project.featuredImage}
        alt={project.featuredImageAlt || project.title}
        className="aspect-[16/9] w-full border-b border-[var(--border)] object-cover"
      />
      <div className="p-6 sm:p-7">
        <p className="text-sm font-medium text-[var(--accent)]">{project.role}</p>
        <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
        {project.summary && (
          <p className="mt-3 leading-7 text-[var(--muted)]">{project.summary}</p>
        )}
        {project.description && (
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            {project.description}
          </p>
        )}
        <TagList values={project.technologies} label={`${project.title} technologies`} />
        {links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-4">
            {links.map((link) => (
              <li key={`${link.label}-${link.url}`}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection({ portfolio }: ProjectsSectionProps) {
  const { projects: presentation } = portfolio.presentation;

  if (portfolio.projects.length === 0) {
    return null;
  }

  return (
    <SectionFrame
      id="projects"
      sectionTitle={presentation.sectionTitle}
      heading={presentation.heading}
      description={presentation.description}
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {portfolio.projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionFrame>
  );
}
