import { Workout } from "../types";

// Rotação simples: sugere o treino seguinte ao último concluído, na ordem
// que o usuário arrasta na aba Meu Treino (A → B → C → A...).
// Sem histórico, ou treino do histórico deletado → primeiro da lista.
export function getNextWorkout(
  workouts: Workout[],
  lastWorkoutId: string | null,
): Workout | null {
  if (workouts.length === 0) return null;
  if (!lastWorkoutId) return workouts[0];
  const idx = workouts.findIndex((w) => w.id === lastWorkoutId);
  if (idx === -1) return workouts[0];
  return workouts[(idx + 1) % workouts.length];
}
