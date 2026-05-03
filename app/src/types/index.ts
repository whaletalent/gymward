export interface Profile {
  id: string;
  name: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  secondaryMuscles: string[];
  equipment: string;
  category: string;
  difficulty: string;
  instructions: string;
  tips: string[];
  imageUrl: string | null;
  isCustom: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exercise: Exercise;
  order: number;
  targetSets: number;
  targetReps: number;
  restSeconds: number;
  notes: string;
  supersetGroup: number | null;
}

export interface Workout {
  id: string;
  name: string;
  dayOfWeek: number[];
  exercises: WorkoutExercise[];
  createdAt: string;
}

export interface SessionSet {
  id: string;
  exerciseId: string;
  setNumber: number;
  type: "Normal" | "Aquecimento" | "Drop" | "Falha";
  targetReps: number | null;
  targetWeight: number | null;
  actualReps: number | null;
  actualWeight: number | null;
  completed: boolean;
  rpe: number | null;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  startedAt: string;
  finishedAt: string | null;
  durationSec: number | null;
  sets: SessionSet[];
}

export type MuscleGroup =
  | "Peito" | "Costas" | "Ombros" | "Bíceps" | "Tríceps"
  | "Antebraço" | "Abdômen" | "Quadríceps" | "Posterior"
  | "Glúteos" | "Panturrilha";
