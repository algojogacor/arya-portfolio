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
import { getGuestbookEntries, getPosts, getProjects, getSettings } from "@/lib/content";
import { databaseConfigured } from "@/lib/db";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [settings, projects, posts, guestbookEntries] = await Promise.all([
    getSettings(),
    getProjects(),
    getPosts(),
    getGuestbookEntries({ limit: 8 }),
  ]);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 5);
  const guestbookAvailable = databaseConfigured();

  return (
    <main>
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
