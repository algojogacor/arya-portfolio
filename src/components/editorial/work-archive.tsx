"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function WorkArchive({ projects }: { projects: PortfolioProject[] }) {
  const statuses = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.status)))], [projects]);
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = projects.filter((project) => {
    const matchesStatus = status === "All" || project.status === status;
    const haystack = `${project.title} ${project.summary} ${project.stack.join(" ")} ${project.features.join(" ")}`.toLowerCase();
    return matchesStatus && haystack.includes(query.toLowerCase());
  });

  return (
    <div className="archive-shell">
      <div className="archive-controls">
        <label className="archive-search"><span>Search archive</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Project, stack, or feature" /></label>
        <div className="archive-filters" aria-label="Filter projects by status">
          {statuses.map((item) => <button type="button" key={item} className={status === item ? "is-active" : undefined} onClick={() => setStatus(item)}>{item}</button>)}
        </div>
      </div>
      <p className="archive-count">{String(filtered.length).padStart(2, "0")} projects shown</p>
      <div className="archive-project-grid">
        {filtered.map((project, index) => (
          <Link key={project.id} href={`/work/${project.slug}`} className="archive-project-card">
            <div className="archive-project-topline"><span>{String(index + 1).padStart(2, "0")}</span><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="status">{project.status}</span></div>
            <h2 data-editor-entity="project" data-editor-id={project.id} data-editor-field="title">{project.title}</h2>
            <p data-editor-entity="project" data-editor-id={project.id} data-editor-field="summary">{project.summary}</p>
            <dl>
              {project.metrics.slice(0, 3).map((metric, metricIndex) => <div key={metric.label}><dt data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.label`}>{metric.label}</dt><dd data-editor-entity="project" data-editor-id={project.id} data-editor-field={`metrics.${metricIndex}.value`}>{metric.value}</dd></div>)}
            </dl>
            <ul>{project.stack.slice(0, 5).map((tech, techIndex) => <li key={tech} data-editor-entity="project" data-editor-id={project.id} data-editor-field={`stack.${techIndex}`}>{tech}</li>)}</ul>
            <footer><span data-editor-entity="project" data-editor-id={project.id} data-editor-field="year">{project.year}</span><span>Open case study ↗</span></footer>
          </Link>
        ))}
      </div>
      {!filtered.length ? <div className="archive-empty"><h2>No project matches this view.</h2><button type="button" onClick={() => { setQuery(""); setStatus("All"); }}>Reset filters</button></div> : null}
    </div>
  );
}
