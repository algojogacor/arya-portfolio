import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient, supabaseConfigured } from "@/lib/supabase/server";

const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

function clientKey(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: NextRequest) {
  if (!supabaseConfigured() || !process.env.CONFIG_ADMIN_EMAIL || !process.env.CONFIG_ADMIN_USER_ID) {
    return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  }

  const key = clientKey(request);
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba kembali beberapa menit lagi." }, { status: 429 });
  }
  if (!entry || entry.resetAt <= now) attempts.set(key, { count: 0, resetAt: now + WINDOW_MS });

  const body = await request.json().catch(() => null) as { password?: string } | null;
  if (!body?.password || body.password.length > 256) {
    return NextResponse.json({ error: "Password tidak valid." }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: process.env.CONFIG_ADMIN_EMAIL, password: body.password });
  if (error || !data.user || data.user.id !== process.env.CONFIG_ADMIN_USER_ID) {
    const current = attempts.get(key)!;
    attempts.set(key, { ...current, count: current.count + 1 });
    if (data.user) await supabase.auth.signOut();
    return NextResponse.json({ error: "Password tidak valid." }, { status: 401 });
  }

  attempts.delete(key);
  return NextResponse.json({ ok: true });
}
