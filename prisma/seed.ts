import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import { fallbackPosts, fallbackProjects, fallbackSettings } from "../src/lib/portfolio-data";

// Match Next.js local conventions: prefer .env.local, then fall back to .env.
config({ path: ".env.local" });
config();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.");
const database = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const id = () => crypto.randomUUID();
const forceSeed = process.env.FORCE_SEED === "true";

async function check(error: { message?: string } | null, context: string) {
  if (error) throw new Error(`${context}: ${error.message || "unknown error"}`);
}

async function main() {
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "portfolio-media";
  const { data: buckets } = await database.storage.listBuckets();
  if (!buckets?.some((item) => item.name === bucket)) {
    await check((await database.storage.createBucket(bucket, { public: true, fileSizeLimit: 8 * 1024 * 1024, allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"] })).error, "storage bucket");
  }

  const now = new Date().toISOString();

  // Remove portfolio entries that were intentionally retired before seeding replacements.
  const { data: retiredProjects } = await database.from("Project").select("id").in("slug", ["jalaagent"]);
  const retiredIds = (retiredProjects || []).map((row) => row.id);
  if (retiredIds.length) {
    await Promise.all([
      database.from("ProjectMetric").delete().in("projectId", retiredIds),
      database.from("ProjectMedia").delete().in("projectId", retiredIds),
    ]);
    await check((await database.from("Project").delete().in("id", retiredIds)).error, "retired projects");
  }
  await check((await database.from("Post").delete().in("slug", ["building-jalaagent-from-scratch"])).error, "retired posts");

  const { data: existingSettings } = await database.from("SiteSettings").select("id,createdAt").eq("id", "main").maybeSingle();
  if (!existingSettings || forceSeed) {
    await check((await database.from("SiteSettings").upsert({ id: "main", ...fallbackSettings, createdAt: existingSettings?.createdAt || now, updatedAt: now }, { onConflict: "id" })).error, "settings");
  }

  for (const project of fallbackProjects) {
    const projectId = id();
    const { id: _fallbackId, metrics, media, ...data } = project;
    const { data: existing } = await database.from("Project").select("id,createdAt").eq("slug", project.slug).maybeSingle();
    if (existing && !forceSeed) continue;
    const actualId = existing?.id || projectId;
    await check((await database.from("Project").upsert({ ...data, id: actualId, createdAt: existing?.createdAt || now, updatedAt: now }, { onConflict: "slug" })).error, `project ${project.slug}`);
    await Promise.all([database.from("ProjectMetric").delete().eq("projectId", actualId), database.from("ProjectMedia").delete().eq("projectId", actualId)]);
    if (metrics.length) await check((await database.from("ProjectMetric").insert(metrics.map((item, sortOrder) => ({ id: id(), projectId: actualId, ...item, sortOrder })))).error, `metrics ${project.slug}`);
    if (media.length) await check((await database.from("ProjectMedia").insert(media.map((item, sortOrder) => ({ id: id(), projectId: actualId, ...item, sortOrder })))).error, `media ${project.slug}`);
  }

  for (const post of fallbackPosts) {
    const { id: _fallbackId, date, ...data } = post;
    const { data: existing } = await database.from("Post").select("id,createdAt").eq("slug", post.slug).maybeSingle();
    if (existing && !forceSeed) continue;
    await check((await database.from("Post").upsert({ ...data, id: existing?.id || id(), date: `${date}T12:00:00.000Z`, createdAt: existing?.createdAt || now, updatedAt: now }, { onConflict: "slug" })).error, `post ${post.slug}`);
  }
}

main().then(() => console.log(`Portfolio seed complete (${forceSeed ? "forced defaults" : "safe insert-only mode"}).`)).catch((error) => { console.error(error); process.exitCode = 1; });
