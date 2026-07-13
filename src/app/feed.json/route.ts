import { getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "");
const HOMEPAGE_URL = `${SITE_URL}/`;

export async function GET() {
  const posts = await getPosts();
  return Response.json({
    version: "https://jsonfeed.org/version/1.1",
    title: "Arya Rizky — Notes & Lab",
    home_page_url: `${HOMEPAGE_URL}#notes`,
    feed_url: `${SITE_URL}/feed.json`,
    authors: [{ name: "Arya Rizky Ardhi Pratama", url: SITE_URL }],
    items: posts.map((post) => ({
      id: `${SITE_URL}/notes/${post.slug}/`,
      url: `${SITE_URL}/notes/${post.slug}/`,
      title: post.title,
      summary: post.excerpt,
      content_text: post.content,
      date_published: new Date(post.date).toISOString(),
      tags: post.tags,
    })),
  }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } });
}
