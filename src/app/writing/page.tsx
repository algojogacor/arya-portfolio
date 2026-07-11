import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/editorial/site-footer";
import { WritingArchive } from "@/components/editorial/writing-archive";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Writing Archive", description: "Notes on product systems, AI workflows, architecture, and experiments by Arya Rizky Ardhi Pratama.", alternates: { canonical: "/writing" } };

export default async function WritingArchivePage() {
  const posts = await getPosts();
  return (
    <main>
      <header className="archive-header archive-header-writing">
        <div className="shell">
          <Link className="back-link" href="/">← Portfolio home</Link>
          <p className="article-kicker">Writing archive / 記録</p>
          <h1 className="archive-title">Notes from systems in motion.</h1>
          <p className="article-deck">Working ideas, architecture decisions, field observations, and lessons that survived contact with real constraints.</p>
        </div>
      </header>
      <section className="archive-section"><div className="shell"><WritingArchive posts={posts} /></div></section>
      <SiteFooter />
    </main>
  );
}
