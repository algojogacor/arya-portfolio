import assert from "node:assert/strict";
import test from "node:test";
import { appendDraftItem, createHistory, editorHistoryReducer, moveDraftItem, removeDraftItem, updateDraftField } from "./draft-model";
import type { PortfolioDraft } from "./types";

const draft: PortfolioDraft = {
  settings: { heroTitle: "ARYA", skills: ["Next.js", "Supabase"] } as PortfolioDraft["settings"],
  projects: [{ id: "p1", title: "Laras", published: true }, { id: "p2", title: "Second", published: false }] as PortfolioDraft["projects"],
  posts: [],
};

test("field changes produce a new draft and preserve the original", () => {
  const next = updateDraftField(draft, { entity: "project", entityId: "p1", path: "title" }, "Laras OS");
  assert.equal(next.projects[0].title, "Laras OS");
  assert.equal(draft.projects[0].title, "Laras");
});

test("collection items can be deleted and reordered in draft state", () => {
  const removed = removeDraftItem(draft, { entity: "settings", path: "skills.0" });
  assert.deepEqual(removed.settings.skills, ["Supabase"]);

  const moved = moveDraftItem(draft, { entity: "project", entityId: "p2", path: "" }, -1);
  assert.deepEqual(moved.projects.map((project) => project.id), ["p2", "p1"]);
});

test("new collection items are appended without mutating saved state", () => {
  const next = appendDraftItem(draft, { entity: "settings", path: "skills" }, "React");
  assert.deepEqual(next.settings.skills, ["Next.js", "Supabase", "React"]);
  assert.deepEqual(draft.settings.skills, ["Next.js", "Supabase"]);
});

test("history supports real undo and redo over draft snapshots", () => {
  const initial = createHistory(draft);
  const changed = editorHistoryReducer(initial, { type: "commit", draft: updateDraftField(draft, { entity: "settings", path: "heroTitle" }, "ARYA RIZKY"), label: "Edit hero title" });
  const undone = editorHistoryReducer(changed, { type: "undo" });
  const redone = editorHistoryReducer(undone, { type: "redo" });

  assert.equal(changed.present.settings.heroTitle, "ARYA RIZKY");
  assert.equal(undone.present.settings.heroTitle, "ARYA");
  assert.equal(redone.present.settings.heroTitle, "ARYA RIZKY");
});
