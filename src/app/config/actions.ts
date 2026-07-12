"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertAdmin } from "@/lib/auth";
import { databaseConfigured, getDatabase } from "@/lib/db";
import { BaselineSchema, PortfolioDraftSchema, validationIssues, type ValidationIssue } from "@/lib/editor/schema";

function requireDatabase() { if (!databaseConfigured()) throw new Error("Supabase database is not configured."); }
function text(form: FormData, key: string, fallback = "") { const value = form.get(key); return typeof value === "string" ? value.trim() : fallback; }
function nullable(form: FormData, key: string) { return text(form, key) || null; }
function lines(value: string) { return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean); }
function slugify(value: string) { return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90); }
function parseExperience(value: string) { return lines(value).map((line) => { const [role = "", organization = "", period = ""] = line.split("|").map((item) => item.trim()); return { role, organization, period }; }).filter((item) => item.role && item.organization); }
function csv(value: string) { return value.split(",").map((item) => item.trim()).filter(Boolean); }
function yes(value: string) { return ["yes", "true", "1", "visible", "current"].includes(value.trim().toLowerCase()); }
function parseSignals(value: string) { return lines(value).map((line) => { const [metricValue = "", label = "", detail = ""] = line.split("|").map((item) => item.trim()); return { value: metricValue, label, detail }; }).filter((item) => item.value && item.label); }
function parseAchievements(value: string) { return lines(value).map((line) => { const [title = "", event = "", organizer = "", result = "", date = "", description = "", certificateUrl = "", imageUrl = ""] = line.split("|").map((item) => item.trim()); return { title, event, organizer, result, date, description, certificateUrl: certificateUrl || null, imageUrl: imageUrl || null }; }).filter((item) => item.title && item.result); }
function parseMilestones(value: string) { return lines(value).map((line) => { const [period = "", title = "", description = "", tags = ""] = line.split("|").map((item) => item.trim()); return { period, title, description, tags: csv(tags) }; }).filter((item) => item.period && item.title); }
function parseEducation(value: string) { return lines(value).map((line) => { const [year = "", title = "", subtitle = "", description = "", current = ""] = line.split("|").map((item) => item.trim()); return { year, title, subtitle, description, current: yes(current) }; }).filter((item) => item.year && item.title); }
function parseLanguages(value: string) { return lines(value).map((line) => { const [name = "", level = ""] = line.split("|").map((item) => item.trim()); return { name, level }; }).filter((item) => item.name && item.level); }
function parseSkillCategories(value: string) { return lines(value).map((line) => { const [title = "", skills = ""] = line.split("|").map((item) => item.trim()); return { title, skills: csv(skills) }; }).filter((item) => item.title); }
function parseCurrentBuilding(value: string) { return lines(value).map((line) => { const [name = "", status = "", description = "", tech = ""] = line.split("|").map((item) => item.trim()); return { name, status, description, tech: csv(tech) }; }).filter((item) => item.name); }
function parseNowItems(value: string) { return lines(value).map((line) => { const [label = "", detail = ""] = line.split("|").map((item) => item.trim()); return { label, detail }; }).filter((item) => item.label); }
function parseToolCategories(value: string) { const map = new Map<string, { title: string; tools: { name: string; detail: string }[] }>(); for (const line of lines(value)) { const [title = "", name = "", detail = ""] = line.split("|").map((item) => item.trim()); if (!title || !name) continue; const row = map.get(title) || { title, tools: [] }; row.tools.push({ name, detail }); map.set(title, row); } return Array.from(map.values()); }
function parseTestimonials(value: string) { return lines(value).map((line) => { const [author = "", role = "", quote = "", visible = "yes"] = line.split("|").map((item) => item.trim()); return { author, role, quote, visible: yes(visible) }; }).filter((item) => item.author && item.quote); }
function parseMetrics(value: string) { return lines(value).map((line, sortOrder) => { const [label = "", metricValue = ""] = line.split("|").map((item) => item.trim()); return { label, value: metricValue, sortOrder }; }).filter((item) => item.label && item.value); }
function parseMedia(value: string) { return lines(value).map((line, sortOrder) => { const [url = "", alt = "", caption = ""] = line.split("|").map((item) => item.trim()); return { url, alt: alt || "Project media", caption: caption || null, sortOrder }; }).filter((item) => item.url); }
function id() { return crypto.randomUUID(); }
async function fail(error: { message?: string } | null, fallback: string) { if (error) throw new Error(error.message || fallback); }
async function revision(entityType: string, entityId: string, snapshot: unknown) {
  const { error } = await getDatabase().from("Revision").insert({ id: id(), entityType, entityId, snapshot, createdAt: new Date().toISOString() });
  await fail(error, "Could not create revision.");
}

function visualJson(form: FormData, key: string, maxLength = 1_500_000): unknown {
  const raw = form.get(key);
  if (typeof raw !== "string" || raw.length > maxLength) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export type VisualSaveState = { status: "idle" | "saved" | "validation" | "conflict" | "error"; message: string; requestId?: string; savedAt?: string; errors?: ValidationIssue[] };

export async function saveVisualEditorAction(_previous: VisualSaveState, form: FormData): Promise<VisualSaveState> {
  const requestId = crypto.randomUUID();
  try {
    const admin = await assertAdmin();
    requireDatabase();
    const draftResult = PortfolioDraftSchema.safeParse(visualJson(form, "draft"));
    const baselineResult = BaselineSchema.safeParse(visualJson(form, "baseline", 200_000));
    if (!draftResult.success || !baselineResult.success) {
      const errors = [
        ...(draftResult.success ? [] : validationIssues(draftResult.error)),
        ...(baselineResult.success ? [] : validationIssues(baselineResult.error).map((issue) => ({ ...issue, path: `baseline.${issue.path}` }))),
      ];
      return { status: "validation", message: "Some fields need attention before saving.", errors, requestId };
    }

    const { data, error } = await getDatabase().rpc("save_portfolio_draft", {
      p_payload: { draft: draftResult.data, baseline: baselineResult.data },
      p_actor_id: admin.userId || "owner",
      p_request_id: requestId,
    });
    if (error) {
      if (error.code === "40001" || error.message.includes("EDITOR_CONFLICT")) return { status: "conflict", message: "This content changed in another tab. Your local draft is preserved; reload or compare before retrying.", requestId };
      if (error.code === "PGRST202" || error.message.includes("save_portfolio_draft")) return { status: "error", message: "The atomic editor migration has not been applied to Supabase yet. Run the reviewed additive schema migration, then retry.", requestId };
      return { status: "error", message: "The database rejected the save. Nothing was committed.", requestId };
    }

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/writing");
    draftResult.data.projects.forEach((project) => revalidatePath(`/work/${project.slug}`));
    draftResult.data.posts.forEach((post) => revalidatePath(`/notes/${post.slug}`));
    const result = data as { savedAt?: string } | null;
    return { status: "saved", message: "All changes were saved atomically.", requestId, savedAt: result?.savedAt || new Date().toISOString() };
  } catch {
    return { status: "error", message: "The save could not be completed. Your local draft is still available.", requestId };
  }
}

export async function saveSettingsAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const database = getDatabase();
  const { data: previous } = await database.from("SiteSettings").select("*").eq("id", "main").maybeSingle();
  if (previous) await revision("settings", "main", previous);
  const now = new Date().toISOString();
  const payload = {
    id: "main", name: text(form, "name"), heroEyebrow: text(form, "heroEyebrow"), heroTitle: text(form, "heroTitle", "ARYA"), heroStatement: text(form, "heroStatement"),
    heroDescription: text(form, "heroDescription"), heroArtworkUrl: nullable(form, "heroArtworkUrl"), location: text(form, "location"), timezone: text(form, "timezone"), email: text(form, "email"), profileImageUrl: nullable(form, "profileImageUrl"),
    profileSectionEyebrow: text(form, "profileSectionEyebrow"), profileSectionTitle: text(form, "profileSectionTitle"), profileSectionDescription: text(form, "profileSectionDescription"), profileKicker: text(form, "profileKicker"),
    aboutTitle: text(form, "aboutTitle"), aboutBody: text(form, "aboutBody"), availability: text(form, "availability"), skills: lines(text(form, "skills")),
    experience: parseExperience(text(form, "experience")), signals: parseSignals(text(form, "signals")), achievements: parseAchievements(text(form, "achievements")),
    milestones: parseMilestones(text(form, "milestones")), education: parseEducation(text(form, "education")), languages: parseLanguages(text(form, "languages")),
    skillCategories: parseSkillCategories(text(form, "skillCategories")), labSectionEyebrow: text(form, "labSectionEyebrow"), labSectionTitle: text(form, "labSectionTitle"), labSectionDescription: text(form, "labSectionDescription"), currentBuilding: parseCurrentBuilding(text(form, "currentBuilding")),
    nowFocus: parseNowItems(text(form, "nowFocus")), nowVibe: parseNowItems(text(form, "nowVibe")), toolCategories: parseToolCategories(text(form, "toolCategories")),
    testimonials: parseTestimonials(text(form, "testimonials")), nowLastUpdated: text(form, "nowLastUpdated"), certificateBundleUrl: nullable(form, "certificateBundleUrl"),
    guestbookEnabled: form.get("guestbookEnabled") === "on", guestbookTitle: text(form, "guestbookTitle", "Leave a trace in the guestbook."), guestbookBody: text(form, "guestbookBody"),
    githubUrl: nullable(form, "githubUrl"), linkedinUrl: nullable(form, "linkedinUrl"), instagramUrl: nullable(form, "instagramUrl"),
    resumeUrl: nullable(form, "resumeUrl"), contactTitle: text(form, "contactTitle"), contactBody: text(form, "contactBody"), seoTitle: text(form, "seoTitle"),
    seoDescription: text(form, "seoDescription"), createdAt: previous?.createdAt || now, updatedAt: now,
  };
  const { error } = await database.from("SiteSettings").upsert(payload, { onConflict: "id" });
  await fail(error, "Could not save site settings.");
  revalidatePath("/"); redirect("/config/dashboard?saved=settings");
}

export async function saveProjectAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const database = getDatabase();
  const projectId = text(form, "id") || id();
  const title = text(form, "title");
  const slug = slugify(text(form, "slug") || title);
  const { data: previous } = await database.from("Project").select("*").eq("id", projectId).maybeSingle();
  if (previous) {
    const [{ data: previousMetrics }, { data: previousMedia }] = await Promise.all([
      database.from("ProjectMetric").select("*").eq("projectId", projectId),
      database.from("ProjectMedia").select("*").eq("projectId", projectId),
    ]);
    await revision("project", projectId, { project: previous, metrics: previousMetrics || [], media: previousMedia || [] });
  }
  const now = new Date().toISOString();
  const payload = {
    id: projectId, slug, title, indexLabel: text(form, "indexLabel"), summary: text(form, "summary"), context: text(form, "context"),
    problem: text(form, "problem"), constraints: text(form, "constraints"), architecture: text(form, "architecture"), decisions: text(form, "decisions"),
    outcome: text(form, "outcome"), learnings: text(form, "learnings"), role: text(form, "role"), year: text(form, "year"), status: text(form, "status"),
    stack: lines(text(form, "stack")), features: lines(text(form, "features")), repositoryUrl: nullable(form, "repositoryUrl"), liveUrl: nullable(form, "liveUrl"),
    coverUrl: nullable(form, "coverUrl"), featured: form.get("featured") === "on", published: form.get("published") === "on",
    sortOrder: Number.parseInt(text(form, "sortOrder", "0"), 10) || 0, createdAt: previous?.createdAt || now, updatedAt: now,
  };
  const { error } = await database.from("Project").upsert(payload, { onConflict: "id" });
  await fail(error, "Could not save project.");
  await Promise.all([
    database.from("ProjectMetric").delete().eq("projectId", projectId),
    database.from("ProjectMedia").delete().eq("projectId", projectId),
  ]);
  const metrics = parseMetrics(text(form, "metrics")).map((item) => ({ ...item, id: id(), projectId }));
  const media = parseMedia(text(form, "media")).map((item) => ({ ...item, id: id(), projectId }));
  if (metrics.length) await fail((await database.from("ProjectMetric").insert(metrics)).error, "Could not save metrics.");
  if (media.length) await fail((await database.from("ProjectMedia").insert(media)).error, "Could not save media.");
  revalidatePath("/"); revalidatePath(`/work/${slug}`); redirect(`/config/projects/${projectId}?saved=1`);
}

export async function deleteProjectAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const projectId = text(form, "id");
  const database = getDatabase();
  const { data: previous } = await database.from("Project").select("*").eq("id", projectId).maybeSingle();
  if (previous) {
    const [{ data: previousMetrics }, { data: previousMedia }] = await Promise.all([
      database.from("ProjectMetric").select("*").eq("projectId", projectId),
      database.from("ProjectMedia").select("*").eq("projectId", projectId),
    ]);
    await revision("project", projectId, { project: previous, metrics: previousMetrics || [], media: previousMedia || [] });
  }
  await fail((await database.from("Project").delete().eq("id", projectId)).error, "Could not delete project.");
  revalidatePath("/"); redirect("/config/dashboard?deleted=project");
}

export async function savePostAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const database = getDatabase();
  const postId = text(form, "id") || id();
  const title = text(form, "title");
  const slug = slugify(text(form, "slug") || title);
  const { data: previous } = await database.from("Post").select("*").eq("id", postId).maybeSingle();
  if (previous) await revision("post", postId, previous);
  const now = new Date().toISOString();
  const payload = {
    id: postId, slug, title, excerpt: text(form, "excerpt"), content: text(form, "content"),
    date: `${text(form, "date") || now.slice(0, 10)}T12:00:00.000Z`, readingTime: text(form, "readingTime"), category: text(form, "category"),
    tags: lines(text(form, "tags")), coverUrl: nullable(form, "coverUrl"), published: form.get("published") === "on",
    createdAt: previous?.createdAt || now, updatedAt: now,
  };
  await fail((await database.from("Post").upsert(payload, { onConflict: "id" })).error, "Could not save note.");
  revalidatePath("/"); revalidatePath(`/notes/${slug}`); revalidatePath("/feed.xml"); revalidatePath("/feed.json");
  redirect(`/config/notes/${postId}?saved=1`);
}

export async function deletePostAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const postId = text(form, "id");
  const database = getDatabase();
  const { data: previous } = await database.from("Post").select("*").eq("id", postId).maybeSingle();
  if (previous) await revision("post", postId, previous);
  await fail((await database.from("Post").delete().eq("id", postId)).error, "Could not delete note.");
  revalidatePath("/"); redirect("/config/dashboard?deleted=note");
}


export async function restoreRevisionAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const revisionId = text(form, "revisionId");
  const database = getDatabase();
  const { data: row, error } = await database.from("Revision").select("*").eq("id", revisionId).maybeSingle();
  await fail(error, "Could not read revision.");
  if (!row) throw new Error("Revision not found.");
  const snapshot = row.snapshot as Record<string, unknown>;

  if (row.entityType === "settings") {
    await fail((await database.from("SiteSettings").upsert({ ...snapshot, updatedAt: new Date().toISOString() }, { onConflict: "id" })).error, "Could not restore settings.");
  } else if (row.entityType === "post") {
    await fail((await database.from("Post").upsert({ ...snapshot, updatedAt: new Date().toISOString() }, { onConflict: "id" })).error, "Could not restore note.");
  } else if (row.entityType === "guestbook") {
    await fail((await database.from("GuestbookEntry").upsert({ ...snapshot, updatedAt: new Date().toISOString() }, { onConflict: "id" })).error, "Could not restore guestbook entry.");
  } else if (row.entityType === "project") {
    const project = (snapshot.project || snapshot) as Record<string, unknown>;
    const projectId = String(project.id || row.entityId);
    await fail((await database.from("Project").upsert({ ...project, id: projectId, updatedAt: new Date().toISOString() }, { onConflict: "id" })).error, "Could not restore project.");
    await Promise.all([database.from("ProjectMetric").delete().eq("projectId", projectId), database.from("ProjectMedia").delete().eq("projectId", projectId)]);
    const metrics = Array.isArray(snapshot.metrics) ? snapshot.metrics : [];
    const media = Array.isArray(snapshot.media) ? snapshot.media : [];
    if (metrics.length) await fail((await database.from("ProjectMetric").insert(metrics)).error, "Could not restore project metrics.");
    if (media.length) await fail((await database.from("ProjectMedia").insert(media)).error, "Could not restore project media.");
  } else {
    throw new Error("Unsupported revision type.");
  }

  revalidatePath("/");
  redirect("/config/dashboard?restored=1");
}


export async function moderateGuestbookAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const entryId = text(form, "id");
  const status = text(form, "status");
  if (!entryId || !["approved", "rejected", "pending"].includes(status)) throw new Error("Invalid guestbook moderation request.");
  const now = new Date().toISOString();
  const { data: previous } = await getDatabase().from("GuestbookEntry").select("*").eq("id", entryId).maybeSingle();
  if (previous) await revision("guestbook", entryId, previous);
  await fail((await getDatabase().from("GuestbookEntry").update({ status, approvedAt: status === "approved" ? now : null, updatedAt: now }).eq("id", entryId)).error, "Could not update guestbook entry.");
  revalidatePath("/");
  redirect("/config/dashboard?guestbook=updated");
}

export async function deleteGuestbookAction(form: FormData) {
  await assertAdmin(); requireDatabase();
  const entryId = text(form, "id");
  if (!entryId) throw new Error("Guestbook entry is required.");
  const database = getDatabase();
  const { data: previous } = await database.from("GuestbookEntry").select("*").eq("id", entryId).maybeSingle();
  if (previous) await revision("guestbook", entryId, previous);
  await fail((await database.from("GuestbookEntry").delete().eq("id", entryId)).error, "Could not delete guestbook entry.");
  revalidatePath("/");
  redirect("/config/dashboard?guestbook=deleted");
}
