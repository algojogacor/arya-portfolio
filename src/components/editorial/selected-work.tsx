import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/editorial/reveal";
import { GitHubRepoStats } from "@/components/editorial/github-repo-stats";
import { LarasSystemDiagram } from "@/components/editorial/laras-system-diagram";
import type { PortfolioProject } from "@/lib/portfolio-data";

function EditableProjectText({ project, path, children }: { project: PortfolioProject; path: string; children: ReactNode }) {
  return <span data-editor-entity="project" data-editor-id={project.id} data-editor-field={path}>{children}</span>;
}

function EditableProjectStack({ project, limit }: { project: PortfolioProject; limit: number }) {
  return (
    <>
      {project.stack.slice(0, limit).map((tech, techIndex) => (
        <span key={tech} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`stack.${techIndex}`}>
          {tech}{techIndex < Math.min(project.stack.length, limit) - 1 ? " · " : ""}
        </span>
      ))}
    </>
  );
}

function GenericProjectPlate({ project }: { project: PortfolioProject }) {
  const monogram = project.title
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div className="project-plate" aria-hidden="true">
      <div className="project-plate-grid" />
      <div className="project-plate-header">
        <span>Folio <EditableProjectText project={project} path="indexLabel">{project.indexLabel}</EditableProjectText></span>
        <EditableProjectText project={project} path="status">{project.status}</EditableProjectText>
      </div>
      <div className="project-plate-center">
        <span className="project-monogram">{monogram}</span>
        <div>
          <p>Selected system</p>
          <h4 data-editor-entity="project" data-editor-id={project.id} data-editor-field="title">{project.title}</h4>
        </div>
      </div>
      <dl className="project-plate-metrics">
        {project.metrics.slice(0, 3).map((metric, metricIndex) => (
          <div key={`${metric.label}-${metric.value}`}>
            <dt data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.label`}>{metric.label}</dt>
            <dd data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.value`}>{metric.value}</dd>
          </div>
        ))}
      </dl>
      <div className="project-plate-footer">
        <EditableProjectText project={project} path="year">{project.year}</EditableProjectText>
        <span><EditableProjectStack project={project} limit={3} /></span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: PortfolioProject }) {
  if (project.coverUrl) {
    return (
      <figure className="project-cover" data-editor-entity="project" data-editor-id={project.id} data-editor-field="coverUrl">
        <img className="project-cover-image" src={project.coverUrl} alt={`${project.title} interface`} />
        <figcaption><EditableProjectText project={project} path="title">{project.title}</EditableProjectText> · project view</figcaption>
      </figure>
    );
  }

  if (project.slug === "laras") {
    return (
      <div className="project-plate project-plate-laras" aria-hidden="true">
        <div className="project-plate-header">
          <span>Folio <EditableProjectText project={project} path="indexLabel">{project.indexLabel}</EditableProjectText></span>
          <EditableProjectText project={project} path="status">{project.status}</EditableProjectText>
        </div>
        <LarasSystemDiagram compact />
        <div className="project-plate-footer">
          <EditableProjectText project={project} path="year">{project.year}</EditableProjectText>
          <span>One profile · five verticals</span>
        </div>
      </div>
    );
  }

  return <GenericProjectPlate project={project} />;
}

export function SelectedWork({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section id="work" className="section section-work">
      <div className="shell">
        <Reveal className="section-heading-grid">
          <p className="section-index">01 / 作品</p>
          <div>
            <h2>Selected work</h2>
            <p>Products selected for the problems, trade-offs, and decisions behind them.</p>
          </div>
        </Reveal>

        <div className="work-section-toolbar"><p>Featured case studies</p><Link className="work-archive-link" href="/work">Browse all projects ↗</Link></div>

        <div className="work-list">
          {projects.slice(0, 5).map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <article className={`work-item work-item-${project.slug}`}>
                <Link href={`/work/${project.slug}`} className={`work-visual${project.coverUrl ? " has-project-cover" : ""}`} aria-label={`Read ${project.title} case study`}>
                  <ProjectVisual project={project} />
                </Link>
                <div className="work-copy">
                  <div className="work-meta">
                    <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="indexLabel">{project.indexLabel}</span>
                    <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="year">{project.year}</span>
                    <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="role">{project.role}</span>
                  </div>
                  <h3><Link href={`/work/${project.slug}`} data-editor-entity="project" data-editor-id={project.id} data-editor-field="title">{project.title}</Link></h3>
                  <p data-editor-entity="project" data-editor-id={project.id} data-editor-field="summary">{project.summary}</p>
                  <GitHubRepoStats repositoryUrl={project.repositoryUrl} />
                  <ol className="project-features" aria-label={`${project.title} defining features`}>
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li key={feature}><span>{String(featureIndex + 1).padStart(2, "0")}</span><span data-editor-entity="project" data-editor-id={project.id} data-editor-field={`features.${featureIndex}`}>{feature}</span></li>
                    ))}
                  </ol>
                  <ul className="stack-list" aria-label={`${project.title} technology stack`}>
                    {project.stack.slice(0, 5).map((tech, techIndex) => <li key={tech} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`stack.${techIndex}`}>{tech}</li>)}
                  </ul>
                  <Link className="case-link" href={`/work/${project.slug}`}>
                    Read case study <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
