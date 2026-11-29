// tools/import-free-exercise-db/generate-sql.mjs
import { readFileSync, writeFileSync } from "node:fs";

const outPath = process.argv[2];
if (!outPath) {
  console.error("uso: node generate-sql.mjs <caminho-da-migracao>");
  process.exit(1);
}

const t = JSON.parse(
  readFileSync("supabase/seeds/exercises.transform.json", "utf8"),
);
const pt = JSON.parse(readFileSync("supabase/seeds/exercises.pt.json", "utf8"));

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const arr = (a) =>
  a.length ? `ARRAY[${a.map(q).join(",")}]::text[]` : `ARRAY[]::text[]`;

const rows = [];
for (const x of t) {
  const p = pt[x.external_id];
  if (!p) continue;
  const instructions = p.instructions.join("\n");
  rows.push(
    `  (${q(p.name)}, ${q(x.muscle_group)}, ${arr(x.secondary_muscles)}, ${q(x.equipment)}, ` +
      `${q(x.category)}, ${q(x.difficulty)}, ${q(instructions)}, ARRAY[]::text[], NULL, false, ` +
      `'free-exercise-db', ${q(x.external_id)})`,
  );
}

// Build a VALUES clause for INSERT ... SELECT ... WHERE NOT EXISTS
const values_clause = `(values\n${rows.join(",\n")}\n) as v(name, muscle_group, secondary_muscles, equipment, category, difficulty, instructions, tips, image_url, is_custom, source, external_id)`;

const sql = `-- Gerado de free-exercise-db (Unlicense). ${rows.length} exercícios, PT, imagens placeholder.
insert into public.exercises
  (name, muscle_group, secondary_muscles, equipment, category, difficulty,
   instructions, tips, image_url, is_custom, source, external_id)
select v.name, v.muscle_group, v.secondary_muscles, v.equipment, v.category, v.difficulty,
       v.instructions, v.tips, v.image_url, v.is_custom, v.source, v.external_id
from ${values_clause}
where not exists (
  select 1 from public.exercises e
  where e.external_id = v.external_id and e.external_id is not null
);
`;

writeFileSync(outPath, sql);
console.log(`rows=${rows.length} -> ${outPath}`);
