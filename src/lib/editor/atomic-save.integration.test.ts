import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { Client } from "pg";
import { fallbackProjects, fallbackSettings } from "@/lib/portfolio-data";

const databaseUrl = process.env.TEST_DATABASE_URL;
const safeDatabase = (() => {
  if (!databaseUrl) return false;
  try {
    const url = new URL(databaseUrl);
    return ["127.0.0.1", "localhost"].includes(url.hostname) && url.pathname.toLowerCase().endsWith("_test");
  } catch { return false; }
})();

test("atomic editor RPC rolls back every entity and rejects stale baselines", { skip: !safeDatabase }, async () => {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await client.query("drop schema if exists public cascade; create schema public; do $$ begin if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role; end if; end $$;");
    const schema = await readFile(new URL("../../../supabase/schema.sql", import.meta.url), "utf8");
    await client.query(schema);

    const now = new Date().toISOString();
    await client.query('insert into public."SiteSettings" select * from jsonb_populate_record(null::public."SiteSettings", $1::jsonb)', [JSON.stringify({ ...fallbackSettings, id: "main", createdAt: now, updatedAt: now })]);
    const sourceProject = { ...fallbackProjects[0], id: "p1", createdAt: now, updatedAt: now };
    await client.query('insert into public."Project" select * from jsonb_populate_record(null::public."Project", $1::jsonb)', [JSON.stringify(sourceProject)]);

    const versions = await client.query('select "updatedAt" from public."SiteSettings" where id = \'main\'; select id, "updatedAt" from public."Project" order by id;');
    const settingsVersion = versions[0].rows[0].updatedAt.toISOString();
    const projectVersion = versions[1].rows[0].updatedAt.toISOString();
    const baseline = { settingsUpdatedAt: settingsVersion, projects: [{ id: "p1", updatedAt: projectVersion }], posts: [] };
    const project = { ...fallbackProjects[0], id: "p1", updatedAt: projectVersion };
    const duplicateSlug = { ...project, id: "p2", updatedAt: undefined };

    await assert.rejects(
      client.query("select public.save_portfolio_draft($1::jsonb, 'test-owner', 'rollback-request')", [JSON.stringify({ baseline, draft: { settings: { ...fallbackSettings, heroTitle: "SHOULD ROLLBACK", updatedAt: settingsVersion }, projects: [project, duplicateSlug], posts: [] } })]),
    );
    const afterFailure = await client.query('select "heroTitle" from public."SiteSettings" where id = \'main\'');
    assert.equal(afterFailure.rows[0].heroTitle, fallbackSettings.heroTitle);

    await client.query("select public.save_portfolio_draft($1::jsonb, 'test-owner', 'valid-request')", [JSON.stringify({ baseline, draft: { settings: { ...fallbackSettings, heroTitle: "ATOMIC SAVE", updatedAt: settingsVersion }, projects: [project], posts: [] } })]);
    const afterSuccess = await client.query('select "heroTitle" from public."SiteSettings" where id = \'main\'');
    assert.equal(afterSuccess.rows[0].heroTitle, "ATOMIC SAVE");

    await assert.rejects(
      client.query("select public.save_portfolio_draft($1::jsonb, 'test-owner', 'stale-request')", [JSON.stringify({ baseline, draft: { settings: { ...fallbackSettings, heroTitle: "STALE", updatedAt: settingsVersion }, projects: [project], posts: [] } })]),
      /EDITOR_CONFLICT/,
    );
  } finally {
    await client.end();
  }
});
