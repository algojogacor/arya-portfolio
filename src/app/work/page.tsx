import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/editorial/site-footer";
import { WorkArchive } from "@/components/editorial/work-archive";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Project Archive", description: "All published products and case studies by Arya Rizky Ardhi Pratama.", alternates: { canonical: "/work" } };

export default async function WorkArchivePage() {
  const projects = await getProjects();
  return (
    <main>
      <header className="archive-header">
        <div className="shell">
          <Link className="back-link" href="/">← Portfolio home</Link>
          <p className="article-kicker">Project archive / 全作品</p>
          <h1 className="archive-title">All work, not just the highlights.</h1>
          <p className="article-deck">Search published systems by status, technology, or product detail. Every entry can be edited, reordered, published, or hidden through /config.</p>
        </div>
      </header>
      <section className="archive-section"><div className="shell"><WorkArchive projects={projects} /></div></section>
      <SiteFooter />
    </main>
  );
}
