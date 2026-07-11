import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arya Rizky — Portfolio",
    short_name: "Arya Portfolio",
    description: "Selected work, writing, recognition, and current practice by Arya Rizky Ardhi Pratama.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f0e7",
    theme_color: "#984258",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
