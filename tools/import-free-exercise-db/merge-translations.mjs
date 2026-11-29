// tools/import-free-exercise-db/merge-translations.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const dir = "supabase/seeds/batches";
const files = readdirSync(dir)
  .filter((f) => f.endsWith(".pt.json"))
  .sort();
const merged = {};
for (const f of files) {
  const arr = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
  for (const r of arr)
    merged[r.external_id] = { name: r.name, instructions: r.instructions };
}
writeFileSync(
  "supabase/seeds/exercises.pt.json",
  JSON.stringify(merged, null, 2),
);
console.log(`translated=${Object.keys(merged).length} files=${files.length}`);
