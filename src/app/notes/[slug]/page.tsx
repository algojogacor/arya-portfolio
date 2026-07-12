import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { SiteFooter } from "@/components/editorial/site-footer";
import { getPostBySlug, getPosts } from "@/lib/content";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/notes/${post.slug}` }, openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date } };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: "Arya Rizky Ardhi Pratama" },
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id"}/notes/${post.slug}`,
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postJsonLd) }} />
      <header className="article-header">
        <div className="shell">
          <Link className="back-link" href="/#notes">← Back to notes</Link>
          <p className="article-kicker"><span data-editor-entity="post" data-editor-id={post.id} data-editor-field="category">{post.category}</span> / <span data-editor-entity="post" data-editor-id={post.id} data-editor-field="date">{post.date}</span> / <span data-editor-entity="post" data-editor-id={post.id} data-editor-field="readingTime">{post.readingTime}</span></p>
          <h1 className="article-title" data-editor-entity="post" data-editor-id={post.id} data-editor-field="title">{post.title}</h1>
          <p className="article-deck" data-editor-entity="post" data-editor-id={post.id} data-editor-field="excerpt">{post.excerpt}</p>
        </div>
      </header>
      <article className="article-body prose" data-editor-entity="post" data-editor-id={post.id} data-editor-field="content"><ReactMarkdown>{post.content}</ReactMarkdown></article>
      <SiteFooter />
    </main>
  );
}
