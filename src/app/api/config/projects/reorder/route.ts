import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth";
import { databaseConfigured, getDatabase } from "@/lib/db";

export async function POST(request: Request) {
  try { await assertAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
  if (!databaseConfigured()) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const body = await request.json().catch(() => null) as { ids?: unknown } | null;
  if (!Array.isArray(body?.ids) || !body.ids.every((item) => typeof item === "string")) return NextResponse.json({ error: "Invalid order" }, { status: 400 });
  const database = getDatabase();
  for (const [sortOrder, id] of body.ids.entries()) {
    const { error } = await database.from("Project").update({ sortOrder, updatedAt: new Date().toISOString() }).eq("id", id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
