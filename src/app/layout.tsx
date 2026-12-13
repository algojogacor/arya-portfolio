import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "")}/`;
const SITE_TITLE = "Arya Rizky Ardhi Pratama | Product Builder, Legal Tech & Web Developer — Surabaya";
const SITE_DESCRIPTION = "Arya Rizky Ardhi Pratama adalah product builder dari Surabaya dan mahasiswa Fakultas Hukum Universitas Airlangga (UNAIR) yang membangun legal tech dan produk web; ia juga menerima proyek freelance website untuk bisnis dan UMKM.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s | Arya Rizky" },
  description: SITE_DESCRIPTION,
  applicationName: "Arya Rizky",
  keywords: ["Arya Rizky Ardhi Pratama", "Arya Rizky", "Arya UNAIR", "Arya Rizky UNAIR", "Arya developer", "Arya dev", "Arya Rizky web developer", "Arya Rizky developer", "Arya Rizky portfolio", "Arya Rizky Surabaya", "mahasiswa FH UNAIR", "legal tech Indonesia", "jasa website Surabaya", "Laras", "KontrakPaham", "GriyaLapor", "Next.js"],
  authors: [{ name: "Arya Rizky Ardhi Pratama", url: SITE_URL }],
  creator: "Arya Rizky Ardhi Pratama",
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Arya Rizky Notes" }],
      "application/feed+json": [{ url: "/feed.json", title: "Arya Rizky Notes JSON Feed" }],
    },
  },
  icons: { icon: "/favicon.svg", apple: "/apple-icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Arya Rizky",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1344, height: 768, alt: SITE_TITLE }],
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F1EFE8", colorScheme: "light", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><a className="skip-link" href="#main-content">Skip to content</a><div id="main-content">{children}</div></body>
    </html>
  );
}
