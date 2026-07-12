import assert from "node:assert/strict";
import test from "node:test";
import { PortfolioDraftSchema, validationIssues } from "./schema";
import { fallbackPosts, fallbackProjects, fallbackSettings } from "@/lib/portfolio-data";

test("a complete existing portfolio draft validates", () => {
  const result = PortfolioDraftSchema.safeParse({ settings: fallbackSettings, projects: fallbackProjects, posts: fallbackPosts });
  assert.equal(result.success, true);
});

test("profile section copy is preserved in the visual editor draft", () => {
  const result = PortfolioDraftSchema.safeParse({
    settings: {
      ...fallbackSettings,
      profileSectionTitle: "A configurable profile heading",
    },
    projects: fallbackProjects,
    posts: fallbackPosts,
  });

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.settings.profileSectionTitle, "A configurable profile heading");
});

test("lab section copy is preserved in the visual editor draft", () => {
  const result = PortfolioDraftSchema.safeParse({
    settings: {
      ...fallbackSettings,
      labSectionTitle: "A configurable lab heading",
    },
    projects: fallbackProjects,
    posts: fallbackPosts,
  });

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.settings.labSectionTitle, "A configurable lab heading");
});

test("validation returns field-specific paths", () => {
  const result = PortfolioDraftSchema.safeParse({ settings: { ...fallbackSettings, email: "not-an-email" }, projects: fallbackProjects, posts: fallbackPosts });
  assert.equal(result.success, false);
  if (result.success) return;
  assert.ok(validationIssues(result.error).some((issue) => issue.path === "settings.email"));
});

test("retired JalaAgent slugs are rejected", () => {
  const result = PortfolioDraftSchema.safeParse({ settings: fallbackSettings, projects: [{ ...fallbackProjects[0], slug: "jalaagent" }], posts: fallbackPosts });
  assert.equal(result.success, false);
});
