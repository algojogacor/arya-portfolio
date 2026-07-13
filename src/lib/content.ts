import { unstable_noStore as noStore } from "next/cache";
import { databaseConfigured, getDatabase } from "@/lib/db";
import {
  fallbackPosts,
  fallbackProjects,
  fallbackSettings,
  type GuestbookEntry,
  type PortfolioPost,
  type PortfolioProject,
  type SiteSettingsData,
} from "@/lib/portfolio-data";

const PUBLIC_HERO_EYEBROW = "Web Developer & Product Builder · Surabaya";
const PUBLIC_HERO_TITLE = "Web Developer & Product Builder";
const PUBLIC_SEO_TITLE = "Arya Rizky Ardhi Pratama | Web Developer & Product Builder";
const PUBLIC_SEO_DESCRIPTION = "Official portfolio of Arya Rizky Ardhi Pratama (Arya Rizky), a web developer and product builder in Surabaya creating useful web products, AI workflows, and digital systems.";

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function experienceArray(value: unknown): SiteSettingsData["experience"] {
  if (!Array.isArray(value)) return fallbackSettings.experience;
  return value.filter((item): item is SiteSettingsData["experience"][number] => {
    if (!item || typeof item !== "object") return false;
    const row = item as Record<string, unknown>;
    return typeof row.role === "string" && typeof row.organization === "string" && typeof row.period === "string";
  });
}

function jsonArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? value as T[] : fallback;
}

function structuredArray<T>(value: unknown, fallback: T[]): T[] {
  const rows = jsonArray(value, fallback);
  try {
    return /jalaagent/i.test(JSON.stringify(rows)) ? fallback : rows;
  } catch {
    return fallback;
  }
}

function normalizePublicSettings(settings: SiteSettingsData): SiteSettingsData {
  const normalizedAboutBody = settings.aboutBody.replace(/I am an independent developer/gi, "I am Arya Rizky, a web developer and product builder");
  return {
    ...settings,
    heroEyebrow: PUBLIC_HERO_EYEBROW,
    heroTitle: PUBLIC_HERO_TITLE,
    aboutBody: /Arya Rizky/i.test(normalizedAboutBody) ? normalizedAboutBody : `I am Arya Rizky, a web developer and product builder in Surabaya. ${normalizedAboutBody}`,
    experience: settings.experience.map((item) => ({
      ...item,
      role: item.role.replace(/independent developer/gi, "Web developer"),
    })),
    seoTitle: PUBLIC_SEO_TITLE,
    seoDescription: PUBLIC_SEO_DESCRIPTION,
  };
}

export async function getSettings(): Promise<SiteSettingsData> {
  noStore();
  if (!databaseConfigured()) return normalizePublicSettings(fallbackSettings);
  try {
    const { data, error } = await getDatabase().from("SiteSettings").select("*").eq("id", "main").maybeSingle();
    if (error || !data) return fallbackSettings;
    return normalizePublicSettings({
      ...fallbackSettings,
      ...data,
      heroTitle: typeof data.heroTitle === "string" && data.heroTitle.trim() ? data.heroTitle : fallbackSettings.heroTitle,
      heroArtworkUrl: typeof data.heroArtworkUrl === "string" && data.heroArtworkUrl.trim() ? data.heroArtworkUrl : fallbackSettings.heroArtworkUrl,
      guestbookEnabled: typeof data.guestbookEnabled === "boolean" ? data.guestbookEnabled : fallbackSettings.guestbookEnabled,
      guestbookTitle: typeof data.guestbookTitle === "string" && data.guestbookTitle.trim() ? data.guestbookTitle : fallbackSettings.guestbookTitle,
      guestbookBody: typeof data.guestbookBody === "string" && data.guestbookBody.trim() ? data.guestbookBody : fallbackSettings.guestbookBody,
      skills: Array.isArray(data.skills) ? stringArray(data.skills) : fallbackSettings.skills,
      experience: experienceArray(data.experience),
      signals: structuredArray(data.signals, fallbackSettings.signals),
      achievements: structuredArray(data.achievements, fallbackSettings.achievements),
      milestones: structuredArray(data.milestones, fallbackSettings.milestones),
      education: structuredArray(data.education, fallbackSettings.education),
      languages: structuredArray(data.languages, fallbackSettings.languages),
      skillCategories: structuredArray(data.skillCategories, fallbackSettings.skillCategories),
      currentBuilding: structuredArray(data.currentBuilding, fallbackSettings.currentBuilding),
      nowFocus: structuredArray(data.nowFocus, fallbackSettings.nowFocus),
      nowVibe: structuredArray(data.nowVibe, fallbackSettings.nowVibe),
      toolCategories: structuredArray(data.toolCategories, fallbackSettings.toolCategories),
      testimonials: structuredArray(data.testimonials, fallbackSettings.testimonials),
    } as SiteSettingsData);
  } catch (error) {
    console.error("Falling back to bundled site settings", error);
    return normalizePublicSettings(fallbackSettings);
  }
}

export async function getPublicSettings(): Promise<SiteSettingsData> {
  const settings = await getSettings();
  const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, heroTitle: _heroTitle, seoTitle: _seoTitle, seoDescription: _seoDescription, testimonials, ...publicSettings } = settings as SiteSettingsData & Record<string, unknown>;
  return {
    ...publicSettings,
    heroTitle: PUBLIC_HERO_TITLE,
    seoTitle: PUBLIC_SEO_TITLE,
    seoDescription: PUBLIC_SEO_DESCRIPTION,
    testimonials: testimonials.filter((item) => item.visible),
  } as SiteSettingsData;
}

export async function getProjects(options?: { featuredOnly?: boolean; includeDrafts?: boolean }): Promise<PortfolioProject[]> {
  noStore();
  const fallback = () => fallbackProjects
    .filter((project) => options?.includeDrafts || project.published)
    .filter((project) => !options?.featuredOnly || project.featured)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  if (!databaseConfigured()) return fallback();
  try {
    const database = getDatabase();
    let query = database.from("Project").select("*").neq("slug", "jalaagent").order("sortOrder", { ascending: true });
    if (!options?.includeDrafts) query = query.eq("published", true);
    if (options?.featuredOnly) query = query.eq("featured", true);
    const { data: projects, error } = await query;
    if (error || !projects) return fallback();
    const ids = projects.map((project) => project.id);
    const [{ data: metrics }, { data: media }] = ids.length ? await Promise.all([
      database.from("ProjectMetric").select("*").in("projectId", ids).order("sortOrder", { ascending: true }),
      database.from("ProjectMedia").select("*").in("projectId", ids).order("sortOrder", { ascending: true }),
    ]) : [{ data: [] }, { data: [] }];
    const normalized = projects.map((row) => ({
      ...row,
      stack: stringArray(row.stack),
      features: stringArray(row.features),
      metrics: (metrics || []).filter((item) => item.projectId === row.id).map(({ label, value }) => ({ label, value })),
      media: (media || []).filter((item) => item.projectId === row.id).map(({ url, alt, caption }) => ({ url, alt, caption })),
    })) as PortfolioProject[];
    const laras = fallbackProjects.find((project) => project.slug === "laras");
    const withLaras = laras && !normalized.some((project) => project.slug === "laras")
      ? [{ ...laras, sortOrder: -1 }, ...normalized]
      : normalized;
    return withLaras.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.error("Falling back to bundled projects", error);
    return fallback();
  }
}

export async function getProjectBySlug(slug: string): Promise<PortfolioProject | null> {
  if (slug.toLowerCase() === "jalaagent") return null;
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getPosts(includeDrafts = false): Promise<PortfolioPost[]> {
  noStore();
  const fallback = () => fallbackPosts.filter((post) => includeDrafts || post.published).sort((a, b) => b.date.localeCompare(a.date));
  if (!databaseConfigured()) return fallback();
  try {
    let query = getDatabase().from("Post").select("*").neq("slug", "building-jalaagent-from-scratch").order("date", { ascending: false });
    if (!includeDrafts) query = query.eq("published", true);
    const { data, error } = await query;
    if (error || !data) return fallback();
    const normalized = data.map((row) => ({ ...row, date: String(row.date).slice(0, 10), tags: stringArray(row.tags) })) as PortfolioPost[];
    const larasPost = fallbackPosts.find((post) => post.slug === "designing-laras-around-one-living-profile");
    const withLaras = larasPost && !normalized.some((post) => post.slug === larasPost.slug)
      ? [larasPost, ...normalized]
      : normalized;
    return withLaras.sort((a, b) => b.date.localeCompare(a.date));
  } catch (error) {
    console.error("Falling back to bundled notes", error);
    return fallback();
  }
}

export async function getPostBySlug(slug: string): Promise<PortfolioPost | null> {
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}


export type RevisionRecord = { id: string; entityType: string; entityId: string; snapshot: unknown; createdAt: string };

export async function getRevisions(limit = 10): Promise<RevisionRecord[]> {
  noStore();
  if (!databaseConfigured()) return [];
  const { data, error } = await getDatabase().from("Revision").select("id,entityType,entityId,snapshot,createdAt").order("createdAt", { ascending: false }).limit(limit);
  if (error || !data) return [];
  return data as RevisionRecord[];
}


export async function getGuestbookEntries(options?: { includePending?: boolean; limit?: number }): Promise<GuestbookEntry[]> {
  noStore();
  if (!databaseConfigured()) return [];
  try {
    let query = getDatabase()
      .from("GuestbookEntry")
      .select("id,name,message,website,status,createdAt,approvedAt")
      .order("createdAt", { ascending: false })
      .limit(options?.limit || 50);
    if (!options?.includePending) query = query.eq("status", "approved");
    const { data, error } = await query;
    if (error || !data) return [];
    return data.map((row) => ({
      ...row,
      status: row.status === "approved" || row.status === "rejected" ? row.status : "pending",
      createdAt: String(row.createdAt),
      approvedAt: row.approvedAt ? String(row.approvedAt) : null,
    })) as GuestbookEntry[];
  } catch (error) {
    console.error("Could not load guestbook entries", error);
    return [];
  }
}
