// Mock data for the landing demos. Words come from the dictionary (i18n/en.ts, i18n/pt-BR.ts): pt-BR uses the
// catalog's translated names, English the original free-exercise-db names. Photos are the catalog's first
// image, re-encoded into /demo/exercises/<externalId>.jpg. People's names are mock data and stay as they are.
import { asset } from "../lib/asset";
import type { Dict } from "../i18n/en";

export type DemoSet = { weight: number; reps: number };

export type DemoExercise = {
  externalId: string;
  name: string;
  /** Short label for chips/tabs (the app truncates long names). */
  short: string;
  muscle: string;
  restSec: number;
  sets: DemoSet[];
};

export type DemoWorkout = {
  letter: "A" | "B" | "C";
  name: string;
  /** workoutVisual(index): blue / coral / sage with their ink colours. */
  color: string;
  ink: string;
  exercises: DemoExercise[];
};

export const exerciseImage = (externalId: string) =>
  asset(`demo/exercises/${externalId}.jpg`);

const sets = (n: number, weight: number, reps: number): DemoSet[] =>
  Array.from({ length: n }, () => ({ weight, reps }));

// Language-neutral part of each exercise; names and muscles come from the dictionary (demo.exercises).
const EXERCISE_BASE = {
  bench: {
    externalId: "Barbell_Bench_Press_-_Medium_Grip",
    restSec: 90,
    sets: sets(4, 60, 12),
  },
  incline: {
    externalId: "Incline_Dumbbell_Press",
    restSec: 90,
    sets: sets(3, 22, 10),
  },
  military: {
    externalId: "Standing_Military_Press",
    restSec: 90,
    sets: sets(3, 30, 10),
  },
  pullup: { externalId: "Pullups", restSec: 120, sets: sets(4, 0, 8) },
  row: { externalId: "Seated_Cable_Rows", restSec: 90, sets: sets(4, 50, 12) },
  curl: {
    externalId: "Dumbbell_Bicep_Curl",
    restSec: 60,
    sets: sets(3, 12, 12),
  },
  squat: { externalId: "Barbell_Squat", restSec: 120, sets: sets(4, 80, 10) },
  deadlift: {
    externalId: "Barbell_Deadlift",
    restSec: 120,
    sets: sets(3, 100, 8),
  },
};

export type ExerciseKey = keyof typeof EXERCISE_BASE;

export function demoExercises(t: Dict): Record<ExerciseKey, DemoExercise> {
  const out = {} as Record<ExerciseKey, DemoExercise>;
  for (const key of Object.keys(EXERCISE_BASE) as ExerciseKey[])
    out[key] = { ...EXERCISE_BASE[key], ...t.demo.exercises[key] };
  return out;
}

const WORKOUT_PLAN: {
  letter: DemoWorkout["letter"];
  color: string;
  ink: string;
  exercises: ExerciseKey[];
}[] = [
  {
    letter: "A",
    color: "var(--blue)",
    ink: "var(--ink-blue)",
    exercises: ["bench", "incline", "military"],
  },
  {
    letter: "B",
    color: "var(--coral)",
    ink: "var(--ink-coral)",
    exercises: ["pullup", "row", "curl"],
  },
  {
    letter: "C",
    color: "var(--sage)",
    ink: "var(--ink-sage)",
    exercises: ["squat", "deadlift"],
  },
];

/** The A/B/C rotation in the given language (names from demo.workoutNames). */
export function demoWorkouts(t: Dict): DemoWorkout[] {
  const ex = demoExercises(t);
  return WORKOUT_PLAN.map((w, i) => ({
    letter: w.letter,
    name: t.demo.workoutNames[i],
    color: w.color,
    ink: w.ink,
    exercises: w.exercises.map((k) => ex[k]),
  }));
}

export const USER = {
  name: "Rafa",
  username: "rafa.treina",
  initials: "RF",
  level: 6,
  /** XP inside the current level / XP needed for the next. */
  xp: 317,
  xpNext: 561,
  /** Level 6 starts at 1543 XP (ceil(100 × 5^1.7)); 1543 + 317 = 1860. */
  totalXp: 1_860,
  streakWeeks: 2,
  weekDone: 2,
  weekGoal: 3,
};

export type DemoFriend = {
  name: string;
  username: string;
  initials: string;
  color: string;
  level: number;
  totalXp: number;
};

// Levels follow the server formula: level N starts at ceil(100 × (N-1)^1.7) total XP.
export const FRIENDS: DemoFriend[] = [
  {
    name: "Bia Santos",
    username: "bia.santos",
    initials: "BS",
    color: "var(--green)",
    level: 7,
    totalXp: 2_480,
  },
  {
    name: "Caio Lima",
    username: "caiolima",
    initials: "CL",
    color: "var(--blue)",
    level: 6,
    totalXp: 1_690,
  },
  {
    name: "Duda Rocha",
    username: "duda.rocha",
    initials: "DR",
    color: "var(--coral)",
    level: 5,
    totalXp: 1_210,
  },
  {
    name: "Igor Melo",
    username: "igormelo",
    initials: "IM",
    color: "var(--yellow)",
    level: 4,
    totalXp: 940,
  },
  {
    name: "Lu Prado",
    username: "luprado",
    initials: "LP",
    color: "var(--sage)",
    level: 3,
    totalXp: 610,
  },
  {
    name: "Teo Nunes",
    username: "teo.nunes",
    initials: "TN",
    color: "var(--blue)",
    level: 2,
    totalXp: 280,
  },
];
