"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CommandMenu } from "@/components/editorial/command-menu";
import type { PortfolioPost, PortfolioProject, SiteSettingsData } from "@/lib/portfolio-data";

const links = [
  ["Work", "#work"],
  ["Profile", "#about"],
  ["Writing", "#notes"],
  ["Guestbook", "#guestbook"],
  ["Contact", "#contact"],
  ["Jasa Website", "https://jasa.aryariap.my.id"],
] as const;

export function SiteHeader({ projects, posts, settings }: { projects: PortfolioProject[]; posts: PortfolioPost[]; settings: SiteSettingsData }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="Arya Rizky home">
          <span className="wordmark-mark">桜</span>
          <span>ARYA RIZKY</span>
        </Link>
        <nav aria-label="Primary navigation" className="header-nav">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <CommandMenu projects={projects} posts={posts} settings={settings} />
          <a className="visit-link" href="#contact">Connect / 連絡</a>
        </div>
        <button
          className="mobile-nav-trigger"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span>Menu</span><span aria-hidden="true">{mobileOpen ? "×" : "＋"}</span>
        </button>
        <div id="mobile-navigation" className={`mobile-nav-panel${mobileOpen ? " is-open" : ""}`} aria-hidden={!mobileOpen}>
          <nav aria-label="Mobile navigation">
            {links.map(([label, href], index) => <a key={href} href={href} onClick={() => setMobileOpen(false)}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>)}
            <Link href="/work" onClick={() => setMobileOpen(false)}><span>07</span>All projects</Link>
            <Link href="/writing" onClick={() => setMobileOpen(false)}><span>08</span>All writing</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
