import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id";
const SITE_TITLE = "Arya Rizky Ardhi Pratama — Independent Developer";
const SITE_DESCRIPTION = "Portfolio of Arya Rizky Ardhi Pratama — independent developer, creator of Laras, JalaJO founder, national competition awardee, and Faculty of Law student in Surabaya.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s — Arya Rizky" },
  description: SITE_DESCRIPTION,
  applicationName: "Arya Portfolio",
  keywords: ["Arya Rizky Ardhi Pratama", "JalaJO", "Laras", "career readiness", "trustworthy AI", "WhatsApp bots", "Next.js", "Surabaya", "Universitas Airlangga", "portfolio"],
  authors: [{ name: "Arya Rizky Ardhi Pratama", url: SITE_URL }],
  creator: "Arya Rizky Ardhi Pratama",
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Arya Rizky — Notes" }],
      "application/feed+json": [{ url: "/feed.json", title: "Arya Rizky — Notes JSON Feed" }],
    },
  },
  icons: { icon: "/favicon.svg", apple: "/apple-icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Arya Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1344, height: 768, alt: SITE_TITLE }],
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F1EFE8", colorScheme: "light", width: "device-width", initialScale: 1 };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arya Rizky Ardhi Pratama",
  url: SITE_URL,
  jobTitle: "Independent Developer",
  description: SITE_DESCRIPTION,
  email: "mailto:aryarizkyardhipratama@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Surabaya", addressCountry: "Indonesia" },
  sameAs: ["https://github.com/algojogacor", "https://www.linkedin.com/in/aryarizkyardhipratama/", "https://instagram.com/aryarizky04"],
  alumniOf: [{ "@type": "EducationalOrganization", name: "SMAN 16 Surabaya" }, { "@type": "CollegeOrUniversity", name: "Universitas Airlangga" }],
  award: ["2nd Winner — IE Games 21st Edition", "2nd Place — BEPRO 2025", "Juara Harapan 2 — OLKIM Unesa 2025"],
  knowsLanguage: ["Indonesian", "Javanese", "English"],
  knowsAbout: ["Career-readiness systems", "Trustworthy AI workflows", "Retrieval-augmented generation", "Messaging systems", "Next.js", "Product engineering"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} /></head>
      <body><a className="skip-link" href="#main-content">Skip to content</a><div id="main-content">{children}</div></body>
    </html>
  );
}
