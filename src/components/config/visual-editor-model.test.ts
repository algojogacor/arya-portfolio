import assert from "node:assert/strict";
import test from "node:test";
import { ADMIN_WORKSPACES, updateAtPath } from "./visual-editor-model";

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
