import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id";
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return [
    { url: site, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${site}/work`, changeFrequency: "weekly", priority: .85 },
    { url: `${site}/writing`, changeFrequency: "weekly", priority: .75 },
    { url: `${site}/feed.xml`, changeFrequency: "weekly", priority: .4 },
    ...projects.map((project) => ({ url: `${site}/work/${project.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .8 })),
    ...posts.map((post) => ({ url: `${site}/notes/${post.slug}`, lastModified: new Date(post.date), changeFrequency: "yearly" as const, priority: .7 })),
  ];
}
