import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

test("mobile project covers preserve a screen-filling 16:10 frame", () => {
  assert.match(css, /\.work-visual\.has-project-cover\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*10/);
  assert.match(css, /\.work-visual\.has-project-cover\s*\.project-cover-image\s*\{[^}]*min-height:\s*0/);
});

test("the visual editor preview becomes fluid on narrow screens", () => {
  assert.match(css, /\.visual-editor-stage\.is-mobile\s+\.visual-editor-frame-shell\s*\{[^}]*width:\s*100%/);
});
