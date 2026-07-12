import assert from "node:assert/strict";
import test from "node:test";
import { normalizeEditorSettings } from "./admin-content";
import { fallbackSettings } from "./portfolio-data";

test("editor supplies safe defaults for newly added section copy on legacy settings rows", () => {
  const settings = normalizeEditorSettings({
    ...fallbackSettings,
    profileSectionTitle: undefined,
    labSectionTitle: undefined,
    labSectionEyebrow: undefined,
    labSectionDescription: undefined,
  });

  assert.equal(settings.profileSectionTitle, fallbackSettings.profileSectionTitle);
  assert.equal(settings.labSectionEyebrow, fallbackSettings.labSectionEyebrow);
  assert.equal(settings.labSectionTitle, fallbackSettings.labSectionTitle);
  assert.equal(settings.labSectionDescription, fallbackSettings.labSectionDescription);
});
