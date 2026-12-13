import type { Metadata } from "next";
import { ContactSection } from "@/components/editorial/contact";
import { GuestbookSection } from "@/components/editorial/guestbook";
import { EditorialHero } from "@/components/editorial/hero";
import { ProfileSection } from "@/components/editorial/profile";
import { SignalsSection } from "@/components/editorial/signals";
import { LabSection } from "@/components/editorial/lab";
import { SelectedWork } from "@/components/editorial/selected-work";
import { SiteFooter } from "@/components/editorial/site-footer";
import { SiteHeader } from "@/components/editorial/site-header";
import { ScrollProgress } from "@/components/editorial/scroll-progress";
import { ChapterRail } from "@/components/editorial/chapter-rail";
import { BackToTop } from "@/components/editorial/back-to-top";
import { getGuestbookEntries, getPosts, getProjects, getPublicSettings } from "@/lib/content";
import { databaseConfigured } from "@/lib/db";

const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio.aryariap.my.id").replace(/\/+$/, "");
const SITE_URL = `${SITE_ORIGIN}/`;
const HOMEPAGE_TITLE = "Arya Rizky Ardhi Pratama | Product Builder, Legal Tech & Web Developer — Surabaya";
const HOMEPAGE_DESCRIPTION = "Arya Rizky Ardhi Pratama adalah product builder dari Surabaya dan mahasiswa Fakultas Hukum Universitas Airlangga (UNAIR) yang membangun legal tech dan produk web; ia juga menerima proyek freelance website untuk bisnis dan UMKM.";

export const metadata: Metadata = {
  title: HOMEPAGE_TITLE,
  description: HOMEPAGE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: { title: HOMEPAGE_TITLE, description: HOMEPAGE_DESCRIPTION, url: SITE_URL, siteName: "Arya Rizky", type: "website", images: [{ url: `${SITE_URL}og-image.png`, width: 1344, height: 768, alt: HOMEPAGE_TITLE }] },
  twitter: { card: "summary_large_image", title: HOMEPAGE_TITLE, description: HOMEPAGE_DESCRIPTION, images: [{ url: `${SITE_URL}og-image.png`, alt: HOMEPAGE_TITLE }] },
};

const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}#website`, url: SITE_URL, name: "Arya Rizky", alternateName: ["Arya Rizky Ardhi Pratama", "Arya Rizky Portfolio"], publisher: { "@id": `${SITE_URL}#person` } },
    { "@type": "ProfilePage", "@id": `${SITE_URL}#profile`, url: SITE_URL, name: "Arya Rizky Ardhi Pratama", mainEntity: { "@id": `${SITE_URL}#person` } },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Arya Rizky Ardhi Pratama",
      alternateName: "Arya Rizky",
      url: SITE_URL,
      mainEntityOfPage: { "@id": `${SITE_URL}#profile` },
      jobTitle: "Product Builder",
      affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Airlangga", alternateName: "UNAIR" },
      description: "Product builder dari Surabaya dan mahasiswa Fakultas Hukum Universitas Airlangga (UNAIR) yang membangun legal tech dan produk web; menerima proyek freelance website untuk bisnis dan UMKM.",
      email: "mailto:aryarizkyardhipratama@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Surabaya", addressCountry: "Indonesia" },
      sameAs: ["https://aryariap.my.id", "https://kontrakpaham.aryariap.my.id", "https://github.com/algojogacor", "https://www.linkedin.com/in/aryarizkyardhipratama/", "https://instagram.com/aryarizky04", "https://independent.academia.edu/zAryarizkyardhipratama"],
      knowsAbout: ["Legal technology", "Law", "Web development", "Career-readiness systems", "Trustworthy AI workflows", "Retrieval-augmented generation", "Messaging systems", "Next.js", "Product engineering"],
    },
  ],
};

export default async function Home() {
  const [settings, projects, posts, guestbookEntries] = await Promise.all([
    getPublicSettings(),
    getProjects(),
    getPosts(),
    getGuestbookEntries({ limit: 8 }),
  ]);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 5);
  const guestbookAvailable = databaseConfigured();

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entityGraph) }} />
      <ScrollProgress />
      <ChapterRail />
      <SiteHeader projects={projects} posts={posts} settings={settings} />
      <EditorialHero settings={settings} />
      <SignalsSection settings={settings} />
      <SelectedWork projects={featuredProjects.length ? featuredProjects : projects.slice(0, 5)} />
      <ProfileSection settings={settings} />
      <LabSection settings={settings} posts={posts} />
      <GuestbookSection settings={settings} entries={guestbookEntries} available={guestbookAvailable} />
      <ContactSection settings={settings} />
      <SiteFooter />
      <BackToTop />
    </main>
  );
}
