"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "home", label: "Opening" },
  { id: "work", label: "Selected work" },
  { id: "about", label: "Profile" },
  { id: "notes", label: "Lab & notes" },
  { id: "guestbook", label: "Guestbook" },
  { id: "contact", label: "Contact" },
] as const;

export function ChapterRail() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-rail" aria-label="Page chapters">
      {chapters.map((chapter, index) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          className={active === chapter.id ? "is-active" : undefined}
          aria-current={active === chapter.id ? "location" : undefined}
        >
          <span className="chapter-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="chapter-label">{chapter.label}</span>
        </a>
      ))}
    </nav>
  );
}
