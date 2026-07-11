import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const MAX_SIZE = 8 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);

function safeName(name: string) {
  const ext = name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
  return `${crypto.randomUUID()}.${ext}`;
}

export async function POST(request: Request) {
  try { await assertAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
  const form = await request.formData();
  const file = form.get("file");
  const folderRaw = String(form.get("folder") || "projects");
  const folder = ["projects", "profile", "notes", "diagrams"].includes(folderRaw) ? folderRaw : "projects";
  if (!(file instanceof File) || file.size === 0 || file.size > MAX_SIZE || !ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "File harus berupa gambar yang didukung dan berukuran maksimal 8 MB." }, { status: 400 });
  }
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "portfolio-media";
  const path = `${folder}/${safeName(file.name)}`;
  const supabase = createSupabaseAdminClient();
  const bytes = Buffer.from(await file.arrayBuffer());
  const { error } = await supabase.storage.from(bucket).upload(path, bytes, { contentType: file.type, upsert: false, cacheControl: "31536000" });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl, path });
}
