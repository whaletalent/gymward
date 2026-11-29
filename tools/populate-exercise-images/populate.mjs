// Baixa as fotos de execução da free-exercise-db e sobe pro Supabase Storage.
// Uso: node --env-file=supabase/.env tools/populate-exercise-images/populate.mjs
import { readFileSync, writeFileSync } from "node:fs";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error(
    "Faltam SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY (use --env-file=supabase/.env)",
  );
  process.exit(1);
}

const BUCKET = "exercise-images";
const RAW =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises";
const CONCURRENCY = 10;

const ids = JSON.parse(
  readFileSync("supabase/seeds/exercises.transform.json", "utf8"),
).map((x) => x.external_id);

const publicUrl = (path) =>
  `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;

async function alreadyUploaded(path) {
  try {
    const r = await fetch(publicUrl(path), { method: "HEAD" });
    return r.ok;
  } catch {
    return false;
  }
}

async function uploadOne(id, file) {
  const path = `${id}/${file}`;
  if (await alreadyUploaded(path)) return true; // resumível
  const src = await fetch(`${RAW}/${id}/${file}`);
  if (!src.ok) return false; // 404 na fonte
  const body = Buffer.from(await src.arrayBuffer());
  const up = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${SERVICE_KEY}`,
        "Content-Type": "image/jpeg",
        "x-upsert": "true",
      },
      body,
    },
  );
  return up.ok;
}

async function processId(id) {
  const ok0 = await uploadOne(id, "0.jpg"); // 0.jpg define o sucesso (vira image_url)
  if (ok0) await uploadOne(id, "1.jpg"); // 1.jpg best-effort (animação futura)
  return ok0;
}

const succeeded = [];
const failed = [];
let done = 0;
for (let i = 0; i < ids.length; i += CONCURRENCY) {
  const chunk = ids.slice(i, i + CONCURRENCY);
  const results = await Promise.all(
    chunk.map((id) => processId(id).then((ok) => ({ id, ok }))),
  );
  for (const { id, ok } of results) (ok ? succeeded : failed).push(id);
  done += chunk.length;
  console.log(
    `progresso: ${done}/${ids.length} (ok=${succeeded.length} falhas=${failed.length})`,
  );
}

const dir = "tools/populate-exercise-images";
writeFileSync(`${dir}/succeeded.json`, JSON.stringify(succeeded, null, 2));
writeFileSync(`${dir}/failed.json`, JSON.stringify(failed, null, 2));

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const sql = succeeded.length
  ? `update public.exercises
set image_url = ${q(`${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`)} || external_id || '/0.jpg'
where source = 'free-exercise-db'
  and external_id in (${succeeded.map(q).join(", ")});
`
  : "-- nenhum upload bem-sucedido\n";
writeFileSync(`${dir}/set-image-urls.sql`, sql);

console.log(`\nconcluído: ok=${succeeded.length} falhas=${failed.length}`);
console.log(
  `aplique: docker exec -i supabase_db_maxxrep psql -U postgres -d postgres < ${dir}/set-image-urls.sql`,
);
