"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PortfolioPost, PortfolioProject, SiteSettingsData } from "@/lib/portfolio-data";

type CommandItem = { label: string; detail: string; href: string; group: string; external?: boolean };

export function CommandMenu({ projects, posts, settings }: { projects: PortfolioProject[]; posts: PortfolioPost[]; settings: SiteSettingsData }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  const items = useMemo<CommandItem[]>(() => {
    const navigation: CommandItem[] = [
      { label: "Opening", detail: "Hero and introduction", href: "#home", group: "Navigate" },
      { label: "Selected work", detail: "Featured case studies", href: "#work", group: "Navigate" },
      { label: "Profile", detail: "Skills, journey, education, recognition", href: "#about", group: "Navigate" },
      { label: "Lab & writing", detail: "Current work, tools, and notes", href: "#notes", group: "Navigate" },
      { label: "Guestbook", detail: "Read or leave a message", href: "#guestbook", group: "Navigate" },
      { label: "Contact", detail: "Email and social links", href: "#contact", group: "Navigate" },
      { label: "All projects", detail: "Search the complete project archive", href: "/work", group: "Explore" },
      { label: "All writing", detail: "Browse every published note", href: "/writing", group: "Explore" },
    ];
    const projectItems = projects.map((project) => ({ label: project.title, detail: `${project.status} · ${project.year}`, href: `/work/${project.slug}`, group: "Projects" }));
    const postItems = posts.map((post) => ({ label: post.title, detail: `${post.category} · ${post.readingTime}`, href: `/notes/${post.slug}`, group: "Writing" }));
    const connections: CommandItem[] = [
      settings.githubUrl ? { label: "GitHub", detail: "Open profile", href: settings.githubUrl, group: "Connect", external: true } : null,
      settings.linkedinUrl ? { label: "LinkedIn", detail: "Open profile", href: settings.linkedinUrl, group: "Connect", external: true } : null,
      settings.instagramUrl ? { label: "Instagram", detail: "Open profile", href: settings.instagramUrl, group: "Connect", external: true } : null,
      { label: "Email", detail: settings.email, href: `mailto:${settings.email}`, group: "Connect" },
    ].filter((item): item is CommandItem => Boolean(item));
    return [...navigation, ...projectItems, ...postItems, ...connections];
  }, [posts, projects, settings]);

  const filtered = query.trim()
    ? items.filter((item) => `${item.label} ${item.detail} ${item.group}`.toLowerCase().includes(query.toLowerCase())).slice(0, 14)
    : items.slice(0, 14);

  function open() {
    setQuery("");
    dialogRef.current?.showModal();
    window.setTimeout(() => inputRef.current?.focus(), 20);
  }

  function close() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    function keyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, []);

  return (
    <>
      <button className="command-trigger" type="button" onClick={open} aria-label="Open quick navigation">
        <span>Explore</span><kbd>⌘K</kbd>
      </button>
      <dialog ref={dialogRef} className="command-dialog" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="command-shell" onKeyDown={(event) => {
            const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>(".command-item"));
            const activeIndex = links.indexOf(document.activeElement as HTMLAnchorElement);
            if (event.key === "ArrowDown") { event.preventDefault(); (links[activeIndex + 1] || links[0])?.focus(); }
            if (event.key === "ArrowUp") { event.preventDefault(); (links[activeIndex - 1] || links[links.length - 1])?.focus(); }
            if (event.key === "Enter" && document.activeElement === inputRef.current && links[0]) { event.preventDefault(); links[0].click(); }
          }}>
          <div className="command-search-row">
            <span aria-hidden="true">⌕</span>
            <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, writing, or sections…" aria-label="Search portfolio" />
            <button type="button" onClick={close} aria-label="Close quick navigation">Esc</button>
          </div>
          <div className="command-results" role="listbox" aria-label="Quick navigation results">
            {filtered.length ? filtered.map((item, index) => (
              <a
                key={`${item.group}-${item.href}`}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                onClick={close}
                className="command-item"
              >
                <span className="command-index">{String(index + 1).padStart(2, "0")}</span>
                <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                <em>{item.group}</em>
                <span aria-hidden="true">↗</span>
              </a>
            )) : <div className="command-empty">No matching destination.</div>}
          </div>
          <footer><span>↑↓ browse</span><span>Enter open</span><span>Esc close</span></footer>
        </div>
      </dialog>
    </>
  );
}
