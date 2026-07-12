"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useEffect, useState, type MouseEvent } from "react";
import { ContactSection } from "@/components/editorial/contact";
import { GuestbookSection } from "@/components/editorial/guestbook";
import { EditorialHero } from "@/components/editorial/hero";
import { LabSection } from "@/components/editorial/lab";
import { LarasSystemDiagram } from "@/components/editorial/laras-system-diagram";
import { ProfileSection } from "@/components/editorial/profile";
import { SelectedWork } from "@/components/editorial/selected-work";
import { SignalsSection } from "@/components/editorial/signals";
import { SiteHeader } from "@/components/editorial/site-header";
import { WorkArchive } from "@/components/editorial/work-archive";
import { WritingArchive } from "@/components/editorial/writing-archive";
import type { EditorPreviewMessage, EditorTarget, PortfolioDraft, PreviewPage } from "@/lib/editor/types";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function EditorPreview({ initialDraft }: { initialDraft: PortfolioDraft }) {
  const [draft, setDraft] = useState(initialDraft);
  const [page, setPage] = useState<PreviewPage>({ type: "home" });
  const [selected, setSelected] = useState<EditorTarget | null>(null);

  useEffect(() => {
    function receive(event: MessageEvent<EditorPreviewMessage>) {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type !== "portfolio-editor:draft") return;
      setDraft(event.data.draft);
      setPage(event.data.page);
      setSelected(event.data.selected);
    }
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: "portfolio-editor:ready" } satisfies EditorPreviewMessage, window.location.origin);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(() => {
    document.querySelectorAll("[data-editor-selected]").forEach((element) => element.removeAttribute("data-editor-selected"));
    if (!selected) return;
    document.querySelectorAll<HTMLElement>("[data-editor-entity][data-editor-field]").forEach((element) => {
      const matches = element.dataset.editorEntity === selected.entity
        && element.dataset.editorField === selected.path
        && (selected.entity === "settings" || element.dataset.editorId === selected.entityId);
      if (matches) element.setAttribute("data-editor-selected", "true");
    });
  }, [selected, draft, page]);

  function selectFromCanvas(event: MouseEvent<HTMLElement>) {
    const element = (event.target as HTMLElement).closest<HTMLElement>("[data-editor-entity][data-editor-field]");
    const link = (event.target as HTMLElement).closest("a");
    if (link) event.preventDefault();
    if (!element) return;
    event.preventDefault();
    event.stopPropagation();
    const entity = element.dataset.editorEntity;
    const path = element.dataset.editorField;
    if (!path || (entity !== "settings" && entity !== "project" && entity !== "post")) return;
    const target: EditorTarget = { entity, entityId: element.dataset.editorId, path };
    setSelected(target);
    window.parent.postMessage({ type: "portfolio-editor:select", target } satisfies EditorPreviewMessage, window.location.origin);
  }

  return (
    <div className="editor-preview-root" onClickCapture={selectFromCanvas}>
      <PreviewPageSurface draft={draft} page={page} />
    </div>
  );
}

function PreviewPageSurface({ draft, page }: { draft: PortfolioDraft; page: PreviewPage }) {
  const publishedProjects = draft.projects.filter((project) => project.published);
  const publishedPosts = draft.posts.filter((post) => post.published);
  if (page.type === "work") return <main><ArchiveHeader eyebrow="Project archive / 全作品" title="All work, not just the highlights." /><section className="archive-section"><div className="shell"><WorkArchive projects={draft.projects} /></div></section></main>;
  if (page.type === "writing") return <main><ArchiveHeader eyebrow="Writing archive / 記録" title="Notes from systems in motion." /><section className="archive-section"><div className="shell"><WritingArchive posts={draft.posts} /></div></section></main>;
  if (page.type === "project") {
    const project = draft.projects.find((item) => item.id === page.id);
    return project ? <ProjectDraftPreview project={project} /> : <PreviewMissing />;
  }
  if (page.type === "post") {
    const post = draft.posts.find((item) => item.id === page.id);
    return post ? <main><header className="article-header"><div className="shell"><p className="article-kicker"><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="category">{post.category}</span> / <span data-editor-entity="post" data-editor-id={post.id} data-editor-field="date">{post.date}</span> / <span data-editor-entity="post" data-editor-id={post.id} data-editor-field="readingTime">{post.readingTime}</span></p><h1 className="article-title" data-editor-entity="post" data-editor-id={post.id} data-editor-field="title">{post.title}</h1><p className="article-deck" data-editor-entity="post" data-editor-id={post.id} data-editor-field="excerpt">{post.excerpt}</p></div></header><article className="article-body prose" data-editor-entity="post" data-editor-id={post.id} data-editor-field="content"><ReactMarkdown>{post.content}</ReactMarkdown></article></main> : <PreviewMissing />;
  }

  const featured = draft.projects.filter((project) => project.featured && project.published);
  return (
    <main>
      <SiteHeader projects={publishedProjects} posts={publishedPosts} settings={draft.settings} />
      <EditorialHero settings={draft.settings} />
      <SignalsSection settings={draft.settings} />
      <SelectedWork projects={featured.length ? featured : publishedProjects.slice(0, 5)} />
      <ProfileSection settings={draft.settings} />
      <LabSection settings={draft.settings} posts={publishedPosts} />
      <GuestbookSection settings={draft.settings} entries={[]} available={false} />
      <ContactSection settings={draft.settings} />
    </main>
  );
}

function ArchiveHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <header className="archive-header"><div className="shell"><p className="article-kicker">{eyebrow}</p><h1 className="archive-title">{title}</h1><p className="article-deck">Draft preview includes unpublished records so the owner can review layout before publishing.</p></div></header>;
}

function ProjectDraftPreview({ project }: { project: PortfolioProject }) {
  const sections = [
    ["context", "Context", project.context], ["problem", "Problem", project.problem], ["constraints", "Constraints", project.constraints],
    ["architecture", "Architecture", project.architecture], ["decisions", "Decisions", project.decisions], ["outcome", "Outcome", project.outcome], ["learnings", "Learnings", project.learnings],
  ] as const;
  return <main>
    <header className={`article-header article-header-${project.slug}`}><div className="shell">
      <p className="article-kicker"><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="indexLabel">{project.indexLabel}</span> / Case study / <span data-editor-entity="project" data-editor-id={project.id} data-editor-field="status">{project.status}</span></p>
      <h1 className="article-title" data-editor-entity="project" data-editor-id={project.id} data-editor-field="title">{project.title}</h1>
      <p className="article-deck" data-editor-entity="project" data-editor-id={project.id} data-editor-field="summary">{project.summary}</p>
      <div className="article-meta"><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="year">{project.year}</span><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="role">{project.role}</span><span>{project.stack.map((tech, techIndex) => <span key={tech} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`stack.${techIndex}`}>{tech}{techIndex < project.stack.length - 1 ? " · " : ""}</span>)}</span></div>
    </div></header>
    <article className="article-body shell">
      {project.coverUrl ? <figure className="case-media" data-editor-entity="project" data-editor-id={project.id} data-editor-field="coverUrl"><img src={project.coverUrl} alt={`${project.title} project cover`} /></figure> : null}
      {project.slug === "laras" ? <section className="case-system-feature"><div><p className="section-index">System map</p><h2>One profile, five substantial workflows.</h2></div><LarasSystemDiagram /></section> : null}
      {project.metrics.length ? <div className="case-metrics">{project.metrics.map((metric, index) => <div className="case-metric" key={index}><strong data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${index}.value`}>{metric.value}</strong><span data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${index}.label`}>{metric.label}</span></div>)}</div> : null}
      <div className="case-grid"><aside className="case-toc">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</aside><div className="case-content">
        {sections.map(([id, label, body], index) => <section id={id} key={id}><div className="case-section-number">{String(index + 1).padStart(2, "0")}</div><h2>{label}</h2><p data-editor-entity="project" data-editor-id={project.id} data-editor-field={id}>{body}</p></section>)}
        <section className="case-feature-ledger"><div className="case-section-number">08</div><h2>Defining features</h2><ol>{project.features.map((feature, index) => <li key={`${feature}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span><span data-editor-entity="project" data-editor-id={project.id} data-editor-field={`features.${index}`}>{feature}</span></li>)}</ol></section>
        {project.media.map((media, index) => <figure className="case-media" key={index} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`media.${index}.url`}><img src={media.url} alt={media.alt} /><figcaption data-editor-entity="project" data-editor-id={project.id} data-editor-field={`media.${index}.${media.caption ? "caption" : "alt"}`}>{media.caption || media.alt}</figcaption></figure>)}
      </div></div>
    </article>
  </main>;
}

function PreviewMissing() {
  return <main className="route-loading"><span>桜</span><p>This draft record no longer exists.</p><Link href="/config/dashboard">Return to editor</Link></main>;
}
