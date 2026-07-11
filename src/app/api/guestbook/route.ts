import { createHash, randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { databaseConfigured, getDatabase } from "@/lib/db";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 2;

function normalizeWebsite(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString().slice(0, 220) : null;
  } catch {
    return null;
  }
}

function ipHash(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const raw = forwarded || request.headers.get("x-real-ip") || "unknown";
  const salt = process.env.GUESTBOOK_HASH_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || "portfolio-guestbook";
  return createHash("sha256").update(`${salt}:${raw}`).digest("hex");
}

export async function POST(request: Request) {
  if (!databaseConfigured()) {
    return NextResponse.json({ error: "Guestbook is not available until Supabase is connected." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const message = typeof body.message === "string" ? body.message.trim().replace(/\s+/g, " ") : "";
  const website = normalizeWebsite(body.website);
  const honey = typeof body.company === "string" ? body.company.trim() : "";
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  const elapsed = Date.now() - startedAt;

  if (honey || elapsed < 1400 || elapsed > 60 * 60 * 1000) {
    return NextResponse.json({ ok: true, pending: true });
  }
  if (name.length < 2 || name.length > 50) {
    return NextResponse.json({ error: "Name must be between 2 and 50 characters." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 500) {
    return NextResponse.json({ error: "Message must be between 10 and 500 characters." }, { status: 400 });
  }
  if (body.website && !website) {
    return NextResponse.json({ error: "Website must be a valid http or https URL." }, { status: 400 });
  }

  const database = getDatabase();
  const fingerprint = ipHash(request);
  const cutoff = new Date(Date.now() - WINDOW_MS).toISOString();
  const { count } = await database
    .from("GuestbookEntry")
    .select("id", { count: "exact", head: true })
    .eq("ipHash", fingerprint)
    .gte("createdAt", cutoff);

  if ((count || 0) >= MAX_PER_WINDOW) {
    return NextResponse.json({ error: "Too many entries. Please try again later." }, { status: 429 });
  }

  const now = new Date().toISOString();
  const { error } = await database.from("GuestbookEntry").insert({
    id: randomUUID(),
    name,
    message,
    website,
    status: "pending",
    ipHash: fingerprint,
    userAgent: request.headers.get("user-agent")?.slice(0, 300) || null,
    createdAt: now,
    updatedAt: now,
  });

  if (error) {
    console.error("Guestbook insert failed", error);
    return NextResponse.json({ error: "Could not save your entry." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, pending: true });
}
