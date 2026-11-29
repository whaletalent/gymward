// tools/import-free-exercise-db/transform.mjs
import { readFileSync, writeFileSync } from "node:fs";

const SRC = "supabase/seeds/free-exercise-db.source.json";
const OUT = "supabase/seeds/exercises.transform.json";

const MUSCLE = {
  abdominals: "Abdômen",
  biceps: "Bíceps",
  triceps: "Tríceps",
  chest: "Peito",
  shoulders: "Ombros",
  forearms: "Antebraço",
  glutes: "Glúteos",
  quadriceps: "Quadríceps",
  adductors: "Quadríceps",
  hamstrings: "Posterior",
  calves: "Panturrilha",
  lats: "Costas",
  "middle back": "Costas",
  "lower back": "Costas",
  traps: "Costas",
  neck: "Ombros",
  abductors: "Glúteos",
};
const EQUIP = {
  barbell: "Barra",
  dumbbell: "Haltere",
  cable: "Cabo",
  machine: "Máquina",
  "body only": "Corpo",
  kettlebells: "Kettlebell",
  bands: "Elástico",
  "medicine ball": "Bola",
  "exercise ball": "Bola",
  "foam roll": "Rolo",
  "e-z curl bar": "Barra",
  other: "Outro",
};
const LEVEL = {
  beginner: "Iniciante",
  intermediate: "Intermediário",
  expert: "Avançado",
};
const CATEGORY = {
  strength: "Força",
  strongman: "Força",
  powerlifting: "Força",
  stretching: "Alongamento",
  cardio: "Cardio",
  plyometrics: "Cardio",
};

const src = JSON.parse(readFileSync(SRC, "utf8"));
const out = [];
const skipped = [];
const unknownMuscle = new Set();
const unknownEquip = new Set();

for (const ex of src) {
  const primary = ex.primaryMuscles?.[0];
  const muscle_group = primary ? (MUSCLE[primary] ?? null) : null;
  if (!muscle_group) {
    skipped.push(ex.id);
    if (primary) unknownMuscle.add(primary);
    continue;
  }

  const secondary = [
    ...new Set(
      (ex.secondaryMuscles ?? []).map((m) => MUSCLE[m]).filter(Boolean),
    ),
  ].filter((g) => g !== muscle_group);

  let equipment;
  if (ex.equipment == null) equipment = "Nenhum";
  else if (EQUIP[ex.equipment]) equipment = EQUIP[ex.equipment];
  else {
    equipment = "Outro";
    unknownEquip.add(ex.equipment);
  }

  out.push({
    external_id: ex.id,
    name_en: ex.name,
    instructions_en: ex.instructions ?? [],
    muscle_group,
    secondary_muscles: secondary,
    equipment,
    category: CATEGORY[ex.category] ?? "Força",
    difficulty: LEVEL[ex.level] ?? "Iniciante",
  });
}

writeFileSync(OUT, JSON.stringify(out, null, 2));
console.log(`transformed=${out.length} skipped=${skipped.length}`);
if (unknownMuscle.size) console.log("unknown muscles:", [...unknownMuscle]);
if (unknownEquip.size) console.log("unknown equipment:", [...unknownEquip]);
