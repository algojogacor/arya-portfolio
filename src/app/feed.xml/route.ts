import { getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "");
const HOMEPAGE_URL = `${SITE_URL}/`;
const AUTHOR_EMAIL = "aryarizkyardhipratama@gmail.com";
const AUTHOR_NAME = "Arya Rizky Ardhi Pratama";

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/notes/${escapeXml(post.slug)}/</link>
      <guid>${SITE_URL}/notes/${escapeXml(post.slug)}/</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      ${post.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("")}
      <author>${AUTHOR_EMAIL} (${AUTHOR_NAME})</author>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Arya Rizky — Notes &amp; Lab</title>
    <link>${HOMEPAGE_URL}#notes</link>
    <description>Technical notes about architecture, product decisions, and experiments.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
