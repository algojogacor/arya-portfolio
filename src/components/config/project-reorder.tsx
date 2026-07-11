"use client";

import Link from "next/link";
import { useState } from "react";
import type { PortfolioProject } from "@/lib/portfolio-data";

export function ProjectReorder({ projects, enabled }: { projects: PortfolioProject[]; enabled: boolean }) {
  const [items, setItems] = useState(projects);
  const [dragging, setDragging] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  function drop(target: string) {
    if (!dragging || dragging === target) return;
    const next = [...items];
    const from = next.findIndex((item) => item.id === dragging);
    const to = next.findIndex((item) => item.id === target);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    setDragging(null);
  }

  async function save() {
    setStatus("Saving…");
    const response = await fetch("/api/config/projects/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: items.map((item) => item.id) }),
    });
    setStatus(response.ok ? "Order saved." : "Could not save order.");
  }

  return (
    <>
      <div className="config-list">
        {items.map((project) => (
          <div
            className="config-list-row config-draggable"
            key={project.id}
            draggable={enabled}
            onDragStart={() => setDragging(project.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => drop(project.id)}
          >
            <div className="config-drag-copy"><span className="drag-handle" aria-hidden="true">⋮⋮</span><div><h3>{project.indexLabel} {project.title}</h3><p>{project.published ? "Published" : "Draft"} · {project.featured ? "Featured" : "Archive"}</p></div></div>
            <Link className="config-button secondary" href={`/config/projects/${project.id}`}>Edit</Link>
          </div>
        ))}
      </div>
      <div className="config-actions" style={{ marginTop: 14 }}><button className="config-button secondary" type="button" onClick={save} disabled={!enabled}>Save order</button>{status ? <span className="config-help">{status}</span> : null}</div>
    </>
  );
}
