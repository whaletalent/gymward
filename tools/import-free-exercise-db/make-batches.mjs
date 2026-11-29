// tools/import-free-exercise-db/make-batches.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";

const data = JSON.parse(
  readFileSync("supabase/seeds/exercises.transform.json", "utf8"),
);
rmSync("supabase/seeds/batches", { recursive: true, force: true });
mkdirSync("supabase/seeds/batches", { recursive: true });

const SIZE = 40;
let n = 0;
for (let i = 0; i < data.length; i += SIZE) {
  const slice = data
    .slice(i, i + SIZE)
    .map(({ external_id, name_en, instructions_en }) => ({
      external_id,
      name_en,
      instructions_en,
    }));
  writeFileSync(
    `supabase/seeds/batches/batch-${String(n).padStart(3, "0")}.json`,
    JSON.stringify(slice, null, 2),
  );
  n++;
}
console.log(`batches=${n}`);
