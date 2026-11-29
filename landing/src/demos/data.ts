// Mock data for the landing demos (pt-BR). Exercise names are real catalog names; photos are the
// catalog's first image, re-encoded into /demo/exercises/<externalId>.jpg.
import { asset } from "../lib/asset";
import type { MedalCategory, MedalTier } from "./ui/Medal";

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

export const EXERCISES = {
  bench: {
    externalId: "Barbell_Bench_Press_-_Medium_Grip",
    name: "Supino Reto com Barra - Pegada Média",
    short: "Supino Reto",
    muscle: "Peito",
    restSec: 90,
    sets: sets(4, 60, 12),
  },
  incline: {
    externalId: "Incline_Dumbbell_Press",
    name: "Supino Inclinado com Halteres",
    short: "Supino Inclinado",
    muscle: "Peito",
    restSec: 90,
    sets: sets(3, 22, 10),
  },
  military: {
    externalId: "Standing_Military_Press",
    name: "Desenvolvimento Militar em Pé",
    short: "Desenvolvimento",
    muscle: "Ombros",
    restSec: 90,
    sets: sets(3, 30, 10),
  },
  pullup: {
    externalId: "Pullups",
    name: "Barra Fixa",
    short: "Barra Fixa",
    muscle: "Costas",
    restSec: 120,
    sets: sets(4, 0, 8),
  },
  row: {
    externalId: "Seated_Cable_Rows",
    name: "Remada Sentada na Polia",
    short: "Remada Sentada",
    muscle: "Costas",
    restSec: 90,
    sets: sets(4, 50, 12),
  },
  curl: {
    externalId: "Dumbbell_Bicep_Curl",
    name: "Rosca com Halter",
    short: "Rosca",
    muscle: "Bíceps",
    restSec: 60,
    sets: sets(3, 12, 12),
  },
  squat: {
    externalId: "Barbell_Squat",
    name: "Agachamento com Barra",
    short: "Agachamento",
    muscle: "Quadríceps",
    restSec: 120,
    sets: sets(4, 80, 10),
  },
  deadlift: {
    externalId: "Barbell_Deadlift",
    name: "Levantamento Terra com Barra",
    short: "Terra",
    muscle: "Posteriores",
    restSec: 120,
    sets: sets(3, 100, 8),
  },
} satisfies Record<string, DemoExercise>;

export const WORKOUTS: DemoWorkout[] = [
  {
    letter: "A",
    name: "Peito e Tríceps",
    color: "var(--blue)",
    ink: "var(--ink-blue)",
    exercises: [EXERCISES.bench, EXERCISES.incline, EXERCISES.military],
  },
  {
    letter: "B",
    name: "Costas e Bíceps",
    color: "var(--coral)",
    ink: "var(--ink-coral)",
    exercises: [EXERCISES.pullup, EXERCISES.row, EXERCISES.curl],
  },
  {
    letter: "C",
    name: "Pernas",
    color: "var(--sage)",
    ink: "var(--ink-sage)",
    exercises: [EXERCISES.squat, EXERCISES.deadlift],
  },
];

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

export type DemoAchievement = {
  id: string;
  name: string;
  description: string;
  category: MedalCategory;
  tier: MedalTier;
  locked: boolean;
};

// Names/descriptions from the achievements seed (supabase/migrations).
export const ACHIEVEMENTS: DemoAchievement[] = [
  {
    id: "frequency_1",
    name: "Primeiro Treino",
    description: "Finalize seu 1º treino",
    category: "frequency",
    tier: "bronze",
    locked: false,
  },
  {
    id: "volume_1k",
    name: "Levantando Pesos",
    description: "Levante 1.000 kg no total acumulado",
    category: "volume",
    tier: "bronze",
    locked: false,
  },
  {
    id: "pr_1",
    name: "Novo Recorde",
    description: "Bata seu primeiro PR (peso × reps)",
    category: "pr",
    tier: "bronze",
    locked: false,
  },
  {
    id: "volume_10k",
    name: "Tonelada",
    description: "Levante 10.000 kg no total acumulado",
    category: "volume",
    tier: "silver",
    locked: false,
  },
  {
    id: "coverage_all",
    name: "Corpo Todo",
    description: "Treine todos os 11 grupos musculares",
    category: "coverage",
    tier: "gold",
    locked: true,
  },
  {
    id: "streak_52w",
    name: "Ano de Disciplina",
    description: "52 semanas consecutivas com 3+ treinos",
    category: "streak",
    tier: "platinum",
    locked: true,
  },
];
