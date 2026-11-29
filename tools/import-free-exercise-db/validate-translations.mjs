// tools/import-free-exercise-db/validate-translations.mjs
import { readFileSync } from "node:fs";

const t = JSON.parse(
  readFileSync("supabase/seeds/exercises.transform.json", "utf8"),
);
const pt = JSON.parse(readFileSync("supabase/seeds/exercises.pt.json", "utf8"));

const missing = t.filter((x) => !pt[x.external_id]);
// instruções podem ser [] (a fonte não tem passos p/ alguns exercícios); só name é obrigatório
const empty = Object.entries(pt).filter(
  ([, v]) => !v.name?.trim() || !Array.isArray(v.instructions),
);
console.log(
  `transform=${t.length} translated=${Object.keys(pt).length} missing=${missing.length} empty=${empty.length}`,
);
if (missing.length)
  console.log(
    "missing:",
    missing.slice(0, 20).map((x) => x.external_id),
  );
if (empty.length)
  console.log(
    "empty:",
    empty.slice(0, 20).map(([k]) => k),
  );
process.exit(missing.length || empty.length ? 1 : 0);
