import { supabase } from "./supabase";
import {
  Workout,
  WorkoutSession,
  SessionSet,
  WorkoutExercise,
  Exercise,
  FinishSessionResult,
} from "../types";

interface ExerciseRow {
  id: string;
  name: string;
  muscle_group: string;
  secondary_muscles: string[];
  equipment: string;
  category: string;
  difficulty: string;
  instructions: string;
  tips: string[];
  image_url: string | null;
  is_custom: boolean;
  met: number | null;
  seconds_per_rep: number | null;
}

interface WorkoutExerciseRow {
  id: string;
  exercise_id: string;
  order: number;
  target_sets: number;
  target_reps: number;
  rest_seconds: number;
  target_weight: number | null;
  duration_minutes: number | null;
  notes: string;
  superset_group: number | null;
  exercise: ExerciseRow;
}

interface WorkoutRow {
  id: string;
  name: string;
  day_of_week: number[];
  position: number;
  created_at: string;
  workout_exercises: WorkoutExerciseRow[];
}

function mapExercise(r: ExerciseRow): Exercise {
  return {
    id: r.id,
    name: r.name,
    muscleGroup: r.muscle_group,
    secondaryMuscles: r.secondary_muscles,
    equipment: r.equipment,
    category: r.category,
    difficulty: r.difficulty,
    instructions: r.instructions,
    tips: r.tips,
    imageUrl: r.image_url,
    isCustom: r.is_custom,
    met: r.met != null ? Number(r.met) : null,
    secondsPerRep: r.seconds_per_rep != null ? Number(r.seconds_per_rep) : null,
  };
}

function mapWorkoutExercise(r: WorkoutExerciseRow): WorkoutExercise {
  return {
    id: r.id,
    exerciseId: r.exercise_id,
    exercise: mapExercise(r.exercise),
    order: r.order,
    targetSets: r.target_sets,
    targetReps: r.target_reps,
    restSeconds: r.rest_seconds,
    targetWeight: r.target_weight,
    durationMinutes: r.duration_minutes,
    notes: r.notes,
    supersetGroup: r.superset_group,
  };
}

function mapWorkout(r: WorkoutRow): Workout {
  return {
    id: r.id,
    name: r.name,
    dayOfWeek: r.day_of_week,
    createdAt: r.created_at,
    position: r.position,
    exercises: (r.workout_exercises || [])
      .sort((a, b) => a.order - b.order)
      .map(mapWorkoutExercise),
  };
}

const WORKOUT_SELECT = `
  id, name, day_of_week, position, created_at,
  workout_exercises (
    id, exercise_id, "order", target_sets, target_reps, rest_seconds, notes, superset_group,
    target_weight, duration_minutes,
    exercise:exercises (
      id, name, muscle_group, secondary_muscles, equipment, category, difficulty,
      instructions, tips, image_url, is_custom, met, seconds_per_rep
    )
  )
`;

export async function fetchWorkouts(): Promise<Workout[]> {
  const { data, error } = await supabase
    .from("workouts")
    .select(WORKOUT_SELECT)
    .order("position", { ascending: true });
  if (error) throw error;
  return (data as unknown as WorkoutRow[]).map(mapWorkout);
}

export async function fetchWorkout(id: string): Promise<Workout> {
  const { data, error } = await supabase
    .from("workouts")
    .select(WORKOUT_SELECT)
    .eq("id", id)
    .single();
  if (error) throw error;
  return mapWorkout(data as unknown as WorkoutRow);
}

export async function deleteWorkout(id: string): Promise<void> {
  const { error } = await supabase.from("workouts").delete().eq("id", id);
  if (error) throw error;
}

export interface SaveWorkoutItem {
  exerciseId: string;
  order: number;
  targetSets: number;
  targetReps: number;
  restSeconds: number;
  targetWeight: number | null;
  durationMinutes: number | null;
}

export async function saveWorkout(input: {
  id: string | null;
  name: string;
  items: SaveWorkoutItem[];
}): Promise<string> {
  const { data, error } = await supabase.rpc("save_workout", {
    p_workout_id: input.id,
    p_name: input.name,
    p_items: input.items.map((it) => ({
      exercise_id: it.exerciseId,
      order: it.order,
      target_sets: it.targetSets,
      target_reps: it.targetReps,
      rest_seconds: it.restSeconds,
      target_weight: it.targetWeight,
      duration_minutes: it.durationMinutes,
    })),
  });
  if (error) throw error;
  return data as string;
}

export async function reorderWorkouts(ids: string[]): Promise<void> {
  const { error } = await supabase.rpc("reorder_workouts", { p_ids: ids });
  if (error) throw error;
}

// ===== Sessions =====

export async function startSession(workoutId: string): Promise<WorkoutSession> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Não autenticado");

  const { data, error } = await supabase
    .from("workout_sessions")
    .insert({ workout_id: workoutId, user_id: user.id })
    .select("id, workout_id, started_at, finished_at, duration_sec")
    .single();
  if (error) throw error;

  return {
    id: data.id,
    workoutId: data.workout_id,
    startedAt: data.started_at,
    finishedAt: data.finished_at,
    durationSec: data.duration_sec,
    sets: [],
  };
}

export async function recordSet(
  sessionId: string,
  set: Omit<SessionSet, "id">,
): Promise<SessionSet> {
  const { data, error } = await supabase
    .from("session_sets")
    .upsert(
      {
        session_id: sessionId,
        exercise_id: set.exerciseId,
        set_number: set.setNumber,
        type: set.type,
        target_reps: set.targetReps,
        target_weight: set.targetWeight,
        actual_reps: set.actualReps,
        actual_weight: set.actualWeight,
        actual_duration_min: set.actualDurationMin,
        completed: set.completed,
        rpe: set.rpe,
      },
      // Idempotent: a retry after an ambiguous timeout updates the same row.
      { onConflict: "session_id,exercise_id,set_number" },
    )
    .select("*")
    .single();
  if (error) throw error;

  return {
    id: data.id,
    exerciseId: data.exercise_id,
    setNumber: data.set_number,
    type: data.type as SessionSet["type"],
    targetReps: data.target_reps,
    targetWeight: data.target_weight,
    actualReps: data.actual_reps,
    actualWeight: data.actual_weight,
    actualDurationMin: data.actual_duration_min,
    completed: data.completed,
    rpe: data.rpe,
  };
}

// Desfazer série: apaga a linha gravada pelo ✓ (RLS session_sets_all_via_parent: só o dono da sessão).
// Zero linhas afetadas (já apagada num retry) conta como sucesso: o estado desejado é "sem linha".
export async function deleteSet(setId: string): Promise<void> {
  const { error } = await supabase
    .from("session_sets")
    .delete()
    .eq("id", setId);
  if (error) throw error;
}

export async function fetchExerciseBests(): Promise<Map<string, number>> {
  const { data, error } = await supabase.rpc("get_exercise_bests");
  if (error) throw error;
  const rows = (data ?? []) as Array<{
    exercise_id: string;
    best_volume: number;
  }>;
  return new Map(rows.map((r) => [r.exercise_id, Number(r.best_volume)]));
}

export async function finishSession(
  sessionId: string,
): Promise<FinishSessionResult> {
  const { data, error } = await supabase.rpc("finish_workout_session", {
    p_session_id: sessionId,
  });
  if (error) throw error;

  const r = data as {
    xp_breakdown: {
      sets: number;
      workout: number;
      streak: number;
      achievements: number;
    };
    xp_total_gained: number;
    achievements_unlocked: Array<{
      id: string;
      name: string;
      icon: string;
      tier: "bronze" | "silver" | "gold" | "platinum";
      xp_reward: number;
    }>;
    level_before: number;
    level_after: number;
    level_up: boolean;
    current_streak_weeks: number;
    session_volume_kg: number;
    duration_sec: number;
  };

  return {
    xpBreakdown: r.xp_breakdown,
    xpTotalGained: r.xp_total_gained,
    achievementsUnlocked: r.achievements_unlocked.map((a) => ({
      id: a.id,
      name: a.name,
      icon: a.icon,
      tier: a.tier,
      xpReward: a.xp_reward,
    })),
    levelBefore: r.level_before,
    levelAfter: r.level_after,
    levelUp: r.level_up,
    currentStreakWeeks: r.current_streak_weeks,
    sessionVolumeKg: Number(r.session_volume_kg),
    durationSec: r.duration_sec,
  };
}

export async function fetchLastFinishedWorkoutId(): Promise<string | null> {
  // RLS já restringe às sessões do usuário autenticado.
  const { data, error } = await supabase
    .from("workout_sessions")
    .select("workout_id")
    .not("finished_at", "is", null)
    .order("finished_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data?.workout_id ?? null;
}
