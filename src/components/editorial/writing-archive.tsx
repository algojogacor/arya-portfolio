"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PortfolioPost } from "@/lib/portfolio-data";

export function WritingArchive({ posts }: { posts: PortfolioPost[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((post) => post.category)))], [posts]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = posts.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  });

  return (
    <div className="archive-shell">
      <div className="archive-controls">
        <label className="archive-search"><span>Search writing</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, topic, or tag" /></label>
        <div className="archive-filters" aria-label="Filter writing by category">
          {categories.map((item) => <button type="button" key={item} className={category === item ? "is-active" : undefined} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <p className="archive-count">{String(filtered.length).padStart(2, "0")} notes shown</p>
      <div className="writing-archive-list">
        {filtered.map((post, index) => (
          <Link key={post.id} href={`/notes/${post.slug}`} className="writing-archive-row">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div><h2 data-editor-entity="post" data-editor-id={post.id} data-editor-field="title">{post.title}</h2><p data-editor-entity="post" data-editor-id={post.id} data-editor-field="excerpt">{post.excerpt}</p></div>
            <div><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="category">{post.category}</span><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="readingTime">{post.readingTime}</span><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="date">{post.date}</span></div>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      {!filtered.length ? <div className="archive-empty"><h2>No note matches this view.</h2><button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Reset filters</button></div> : null}
    </div>
  );
}
