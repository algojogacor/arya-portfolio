import { redirect } from "next/navigation";
import { createSupabaseServerClient, supabaseConfigured } from "@/lib/supabase/server";

export type AdminState = { authenticated: boolean; configured: boolean; userId?: string };

export async function getAdminState(): Promise<AdminState> {
  if (!supabaseConfigured() || !process.env.CONFIG_ADMIN_USER_ID || !process.env.CONFIG_ADMIN_EMAIL) {
    return { authenticated: false, configured: false };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.getClaims();
    const subject = data?.claims?.sub;
    if (error || !subject || subject !== process.env.CONFIG_ADMIN_USER_ID) {
      return { authenticated: false, configured: true };
    }
    return { authenticated: true, configured: true, userId: subject };
  } catch {
    return { authenticated: false, configured: true };
  }
}

export async function requireAdmin() {
  const state = await getAdminState();
  if (!state.authenticated) redirect("/config");
  return state;
}

export async function assertAdmin() {
  const state = await getAdminState();
  if (!state.authenticated) throw new Error("Unauthorized");
  return state;
}
