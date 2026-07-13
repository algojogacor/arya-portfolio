import type { MetadataRoute } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/config", "/api/config"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
