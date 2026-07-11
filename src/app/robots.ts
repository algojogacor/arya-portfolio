import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/config", "/api/config"] }],
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
