import { createSupabaseAdminClient } from "@/lib/supabase/admin";

/**
 * Runtime data access uses Supabase's server SDK so Vercel does not need a
 * long-lived PostgreSQL connection. Prisma is retained as the schema and
 * migration source of truth in prisma/schema.prisma.
 */
export function databaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getDatabase() {
  if (!databaseConfigured()) throw new Error("Supabase database environment variables are not configured.");
  return createSupabaseAdminClient();
}
