import { test } from "node:test";
import assert from "node:assert/strict";
import en from "../src/i18n/en.js";
import fa from "../src/i18n/fa.js";
import { makeT } from "../src/i18n/translate.js";
import { CATEGORIES } from "../src/utils/categories.js";
import { PRESETS } from "../src/utils/presets.js";

test("Persian has every key that English has, and nothing extra", () => {
  assert.deepEqual(Object.keys(fa).sort(), Object.keys(en).sort());
});

test("every category and preset food has a translation", () => {
  for (const c of CATEGORIES) assert.ok(en[`cat.${c}`] && fa[`cat.${c}`], `category ${c}`);
  for (const p of PRESETS) assert.ok(en[`preset.${p.key}`] && fa[`preset.${p.key}`], `preset ${p.key}`);
});

test("{placeholders} match between languages", () => {
  const holes = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const key of Object.keys(en)) assert.equal(holes(fa[key]), holes(en[key]), key);
});

test("makeT fills parameters and falls back to English, then to the key", () => {
  const t = makeT({ a: "Hi {name}" }, { a: "x", b: "Fallback" });
  assert.equal(t("a", { name: "Sara" }), "Hi Sara");
  assert.equal(t("b"), "Fallback");
  assert.equal(t("missing"), "missing");
});
