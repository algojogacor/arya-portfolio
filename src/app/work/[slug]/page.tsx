import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LarasSystemDiagram } from "@/components/editorial/laras-system-diagram";
import { SiteFooter } from "@/components/editorial/site-footer";
import { getProjectBySlug, getProjects } from "@/lib/content";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.summary,
      url,
      type: "article",
      ...(project.coverUrl ? { images: [{ url: project.coverUrl, alt: `${project.title} project cover` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      ...(project.coverUrl ? { images: [project.coverUrl] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects.length > 1 ? projects[(currentIndex + 1) % projects.length] : null;

  const sections = [
    ["context", "Context", project.context],
    ["problem", "Problem", project.problem],
    ["constraints", "Constraints", project.constraints],
    ["architecture", "Architecture", project.architecture],
    ["decisions", "Decisions", project.decisions],
    ["outcome", "Outcome", project.outcome],
    ["learnings", "Learnings", project.learnings],
  ] as const;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: project.status,
    operatingSystem: "Web",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id"}/work/${project.slug}`,
    codeRepository: project.repositoryUrl || undefined,
    creator: { "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id"}/#person` },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }} />
      <header className={`article-header article-header-${project.slug}`}>
        <div className="shell">
          <Link className="back-link" href="/#work">← Back to selected work</Link>
          <p className="article-kicker"><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="indexLabel">{project.indexLabel}</span> / Case study / <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="status">{project.status}</span></p>
          <h1 className="article-title" data-editor-entity="project" data-editor-id={project.id} data-editor-field="title">{project.title}</h1>
          <p className="article-deck" data-editor-entity="project" data-editor-id={project.id} data-editor-field="summary">{project.summary}</p>
          <div className="article-meta">
            <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="year">{project.year}</span>
            <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="role">{project.role}</span>
            <span>{project.stack.map((tech, techIndex) => <span key={tech} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`stack.${techIndex}`}>{tech}{techIndex < project.stack.length - 1 ? " · " : ""}</span>)}</span>
          </div>
        </div>
      </header>

      <article className="article-body shell">
        {project.coverUrl ? <figure className="case-media" data-editor-entity="project" data-editor-id={project.id} data-editor-field="coverUrl"><img src={project.coverUrl} alt={`${project.title} project cover`} /></figure> : null}
        {project.slug === "laras" ? (
          <section className="case-system-feature" aria-labelledby="laras-system-title">
            <div>
              <p className="section-index">System map</p>
              <h2 id="laras-system-title">One profile, five substantial workflows.</h2>
              <p>The architecture is intentionally centered on verified personal context. Each vertical can evolve independently without asking the user to rebuild their history from scratch.</p>
            </div>
            <LarasSystemDiagram />
          </section>
        ) : null}
        {project.metrics.length ? (
          <div className="case-metrics">
            {project.metrics.map((metric, metricIndex) => <div className="case-metric" key={metric.label}><strong data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.value`}>{metric.value}</strong><span data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.label`}>{metric.label}</span></div>)}
          </div>
        ) : null}
        <div className="case-grid">
          <aside className="case-toc" aria-label="Case study sections">
            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </aside>
          <div className="case-content">
            {sections.map(([id, label, body], index) => (
              <section id={id} key={id}>
                <div className="case-section-number">{String(index + 1).padStart(2, "0")}</div>
                <h2>{label}</h2>
                <p data-editor-entity="project" data-editor-id={project.id} data-editor-field={id}>{body}</p>
              </section>
            ))}
            {project.features.length ? (
              <section className="case-feature-ledger" aria-labelledby="feature-ledger-title">
                <div className="case-section-number">08</div>
                <h2 id="feature-ledger-title">Defining features</h2>
                <ol>{project.features.map((feature, index) => <li key={feature}><span>{String(index + 1).padStart(2, "0")}</span><span data-editor-entity="project" data-editor-id={project.id} data-editor-field={`features.${index}`}>{feature}</span></li>)}</ol>
              </section>
            ) : null}
            {project.media.map((media, mediaIndex) => <figure className="case-media" key={media.url} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`media.${mediaIndex}.url`}><img src={media.url} alt={media.alt} /><figcaption data-editor-entity="project" data-editor-id={project.id} data-editor-field={`media.${mediaIndex}.${media.caption ? "caption" : "alt"}`}>{media.caption || media.alt}</figcaption></figure>)}
            <div className="case-links">
              {project.repositoryUrl ? <a className="editorial-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository ↗</a> : null}
              {project.liveUrl ? <a className="editorial-link" href={project.liveUrl} target="_blank" rel="noreferrer">Visit product ↗</a> : null}
            </div>
          </div>
        </div>
      </article>

      {nextProject && nextProject.slug !== project.slug ? (
        <section className="next-case">
          <Link href={`/work/${nextProject.slug}`} className="shell next-case-link">
            <span className="section-index">Next case study</span>
            <strong data-editor-entity="project" data-editor-id={nextProject.id} data-editor-field="title">{nextProject.title}</strong>
            <span aria-hidden="true">↗</span>
          </Link>
        </section>
      ) : null}
      <SiteFooter />
    </main>
  );
}
