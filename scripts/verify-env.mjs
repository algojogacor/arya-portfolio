import { existsSync } from "node:fs";
import { config } from "dotenv";

if (existsSync(".env.local")) config({ path: ".env.local" });
config();

const required = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_STORAGE_BUCKET",
  "GUESTBOOK_HASH_SALT",
  "CONFIG_ADMIN_EMAIL",
  "CONFIG_ADMIN_USER_ID",
  "NEXT_PUBLIC_SITE_URL",
];

const optional = ["DATABASE_URL", "DIRECT_URL", "FORCE_SEED"];
const missing = required.filter((name) => !process.env[name]?.trim());

console.log("\nArya Portfolio environment check\n");
for (const name of required) {
  console.log(`${process.env[name]?.trim() ? "✓" : "✗"} ${name}`);
}
for (const name of optional) {
  console.log(`${process.env[name]?.trim() ? "✓" : "·"} ${name} (optional)`);
}

const warnings = [];
if (process.env.SUPABASE_SERVICE_ROLE_KEY?.startsWith("NEXT_PUBLIC_")) {
  warnings.push("SUPABASE_SERVICE_ROLE_KEY must never be exposed as a NEXT_PUBLIC variable.");
}
if (process.env.GUESTBOOK_HASH_SALT && process.env.GUESTBOOK_HASH_SALT.length < 32) {
  warnings.push("GUESTBOOK_HASH_SALT should contain at least 32 random characters.");
}
if (process.env.NEXT_PUBLIC_SITE_URL?.endsWith("/")) {
  warnings.push("NEXT_PUBLIC_SITE_URL should not end with a slash.");
}
if (process.env.FORCE_SEED === "true") {
  warnings.push("FORCE_SEED=true can overwrite matching bundled records. Disable it after intentional use.");
}

for (const warning of warnings) console.warn(`WARNING: ${warning}`);

if (missing.length) {
  console.error(`\nMissing required variables: ${missing.join(", ")}`);
  process.exitCode = 1;
} else {
  console.log("\nAll required variables are present. Values were not printed.\n");
}
