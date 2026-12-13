import type { MetadataRoute } from "next";
import { getPosts, getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = `${(process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "")}/`;
  const origin = site.slice(0, -1);
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return [
    { url: site, changeFrequency: "weekly", priority: 1 },
    { url: `${origin}/work/`, changeFrequency: "weekly", priority: .85 },
    { url: `${origin}/writing/`, changeFrequency: "weekly", priority: .75 },
    { url: "https://jasa.aryariap.my.id/", changeFrequency: "monthly", priority: .9 },
    ...projects.map((project) => ({
      url: `${origin}/work/${project.slug}/`,
      ...(project.updatedAt ? { lastModified: new Date(project.updatedAt) } : {}),
      changeFrequency: "monthly" as const,
      priority: .8,
    })),
    ...posts.map((post) => ({
      url: `${origin}/notes/${post.slug}/`,
      ...(post.updatedAt ? { lastModified: new Date(post.updatedAt) } : {}),
      changeFrequency: "yearly" as const,
      priority: .7,
    })),
  ];
}
