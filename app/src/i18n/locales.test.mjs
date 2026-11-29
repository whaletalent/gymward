// Both languages must have the same namespaces, the same keys and the same {{variables}} per key.
// Run with `npm test` (node --test); no app runtime needed: the locales are plain JSON.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "locales");
const LANGS = ["en", "pt-BR"];

function load(lang) {
  const out = {};
  for (const file of readdirSync(join(root, lang)).filter((f) =>
    f.endsWith(".json"),
  ))
    out[file] = JSON.parse(readFileSync(join(root, lang, file), "utf8"));
  return out;
}

// Flattens to { "a.b.c": "text" }.
function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object") flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

const vars = (text) =>
  [...String(text).matchAll(/\{\{\s*([\w.]+)[^}]*\}\}/g)]
    .map((m) => m[1])
    .sort();

const [en, pt] = LANGS.map(load);

test("same namespaces in every language", () => {
  assert.deepEqual(Object.keys(pt).sort(), Object.keys(en).sort());
});

for (const file of Object.keys(en)) {
  const a = flatten(en[file]);
  const b = flatten(pt[file] ?? {});

  test(`${file}: same keys in en and pt-BR`, () => {
    const missing = Object.keys(a).filter((k) => !(k in b));
    const extra = Object.keys(b).filter((k) => !(k in a));
    assert.deepEqual({ missing, extra }, { missing: [], extra: [] });
  });

  test(`${file}: every value is a non-empty string`, () => {
    for (const [lang, flat] of [
      ["en", a],
      ["pt-BR", b],
    ])
      for (const [k, v] of Object.entries(flat))
        assert.ok(
          typeof v === "string" && v.trim() !== "",
          `${lang} ${file} ${k}`,
        );
  });

  test(`${file}: same {{variables}} in both languages`, () => {
    for (const k of Object.keys(a))
      if (k in b) assert.deepEqual(vars(b[k]), vars(a[k]), `${file} ${k}`);
  });
}
