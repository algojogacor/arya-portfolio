import { databaseConfigured, getDatabase } from "@/lib/db";
import type { PortfolioDraft } from "@/lib/editor/types";
import type { PortfolioPost, PortfolioProject, SiteSettingsData } from "@/lib/portfolio-data";

export type AdminContentResult =
  | { ok: true; draft: PortfolioDraft }
  | { ok: false; error: string; draft: null };

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export async function getAdminPortfolioDraft(): Promise<AdminContentResult> {
  if (!databaseConfigured()) return { ok: false, error: "Supabase database is not configured. Admin fallback records are intentionally disabled.", draft: null };

  try {
    const database = getDatabase();
    const [{ data: settings, error: settingsError }, { data: projects, error: projectsError }, { data: posts, error: postsError }] = await Promise.all([
      database.from("SiteSettings").select("*").eq("id", "main").maybeSingle(),
      database.from("Project").select("*").neq("slug", "jalaagent").order("sortOrder", { ascending: true }),
      database.from("Post").select("*").neq("slug", "building-jalaagent-from-scratch").order("date", { ascending: false }),
    ]);

    const firstError = settingsError || projectsError || postsError;
    if (firstError) return { ok: false, error: `Could not load admin content: ${firstError.message}`, draft: null };
    if (!settings) return { ok: false, error: "SiteSettings/main does not exist. Run the reviewed seed or create the record before editing.", draft: null };

    const projectRows = projects || [];
    const ids = projectRows.map((project) => project.id);
    const [{ data: metrics, error: metricsError }, { data: media, error: mediaError }] = ids.length ? await Promise.all([
      database.from("ProjectMetric").select("*").in("projectId", ids).order("sortOrder", { ascending: true }),
      database.from("ProjectMedia").select("*").in("projectId", ids).order("sortOrder", { ascending: true }),
    ]) : [{ data: [], error: null }, { data: [], error: null }];
    if (metricsError || mediaError) return { ok: false, error: `Could not load project collections: ${(metricsError || mediaError)?.message}`, draft: null };

    return {
      ok: true,
      draft: {
        settings: settings as SiteSettingsData & { updatedAt?: string },
        projects: projectRows.map((project) => ({
          ...project,
          stack: strings(project.stack),
          features: strings(project.features),
          metrics: (metrics || []).filter((item) => item.projectId === project.id).map(({ label, value }) => ({ label, value })),
          media: (media || []).filter((item) => item.projectId === project.id).map(({ url, alt, caption }) => ({ url, alt, caption })),
        })) as (PortfolioProject & { updatedAt?: string })[],
        posts: (posts || []).map((post) => ({ ...post, date: String(post.date).slice(0, 10), tags: strings(post.tags) })) as (PortfolioPost & { updatedAt?: string })[],
      },
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Could not load admin content.", draft: null };
  }
}
