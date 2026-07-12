import assert from "node:assert/strict";
import test from "node:test";
import { ADMIN_WORKSPACES, SETTINGS_COLLECTION_PRESETS, collectionRowKey, signalIndexFromPath, updateAtPath } from "./visual-editor-model";

test("updateAtPath updates a nested visual field without mutating the source", () => {
  const source = {
    heroTitle: "ARYA",
    signals: [{ value: "05", label: "Projects", detail: "Active work" }],
  };

  const result = updateAtPath(source, "signals.0.label", "Selected projects");

  assert.equal(result.signals[0].label, "Selected projects");
  assert.equal(source.signals[0].label, "Projects");
  assert.equal(result.heroTitle, "ARYA");
});

test("visual editor keeps every legacy dashboard workspace available", () => {
  assert.deepEqual(
    ADMIN_WORKSPACES.map((workspace) => workspace.id),
    ["settings", "projects", "notes", "guestbook", "revisions"],
  );
});

test("signalIndexFromPath detects the selected homepage signal row", () => {
  assert.equal(signalIndexFromPath("signals.0.value"), 0);
  assert.equal(signalIndexFromPath("signals.12.detail"), 12);
  assert.equal(signalIndexFromPath("heroTitle"), null);
  assert.equal(signalIndexFromPath("signal.1.value"), null);
});

test("lifecycle collections can be added from the editor navigator", () => {
  const presets = Object.fromEntries(SETTINGS_COLLECTION_PRESETS.map((preset) => [preset.path, preset]));

  assert.equal(presets.achievements.selectField, "title");
  assert.equal(presets.experience.selectField, "role");
  assert.equal(presets.milestones.selectField, "title");
  assert.equal(presets.education.selectField, "title");
  assert.equal(presets.languages.selectField, "name");
});

test("collection keys remain unique when newly added rows share placeholder copy", () => {
  const keys = [collectionRowKey("education", 0), collectionRowKey("education", 1)];
  assert.equal(new Set(keys).size, 2);
});
