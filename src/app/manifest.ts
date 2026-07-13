import type { MetadataRoute } from "next";

const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "")}/`;

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arya Rizky",
    short_name: "Arya Rizky",
    description: "Official portfolio of Arya Rizky Ardhi Pratama, web developer and product builder in Surabaya.",
    start_url: SITE_URL,
    display: "standalone",
    background_color: "#f4f0e7",
    theme_color: "#984258",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
