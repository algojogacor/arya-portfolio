import { existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

if (existsSync(".env.local")) config({ path: ".env.local" });
config();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminId = process.env.CONFIG_ADMIN_USER_ID;
const bucket = process.env.SUPABASE_STORAGE_BUCKET || "portfolio-media";

if (!url || !key || !adminId) {
  console.error("Run npm run env:check and complete .env.local first.");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function queryTable(table) {
  const { error, count } = await supabase.from(table).select("*", { count: "exact", head: true });
  if (error) throw new Error(`${table}: ${error.message}`);
  return count ?? 0;
}

async function main() {
  console.log("\nSupabase setup check\n");
  for (const table of ["SiteSettings", "Project", "ProjectMetric", "ProjectMedia", "Post", "GuestbookEntry", "Revision"]) {
    const count = await queryTable(table);
    console.log(`✓ ${table} (${count} rows)`);
  }

  const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
  if (bucketError) throw new Error(`Storage: ${bucketError.message}`);
  if (!buckets?.some((item) => item.name === bucket)) {
    throw new Error(`Storage bucket '${bucket}' was not found. Run npm run db:seed or create it manually.`);
  }
  console.log(`✓ Storage bucket: ${bucket}`);

  const { data: userData, error: userError } = await supabase.auth.admin.getUserById(adminId);
  if (userError || !userData.user) throw new Error(`Admin user: ${userError?.message || "not found"}`);
  if (process.env.CONFIG_ADMIN_EMAIL && userData.user.email !== process.env.CONFIG_ADMIN_EMAIL) {
    throw new Error("CONFIG_ADMIN_EMAIL does not match the email for CONFIG_ADMIN_USER_ID.");
  }
  console.log(`✓ Admin user: ${userData.user.email || adminId}`);
  console.log("\nSupabase is ready for the portfolio.\n");
}

main().catch((error) => {
  console.error(`\nSetup check failed: ${error.message}\n`);
  process.exitCode = 1;
});
