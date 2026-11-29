import { supabase } from "./supabase";
import { Exercise } from "../types";
import i18n, { currentLanguage } from "../i18n";
import { AppError } from "../utils/appError";

interface ExerciseFilters {
  muscleGroup?: string;
  equipment?: string;
  search?: string;
}

export interface ExerciseRow {
  id: string;
  name: string;
  /** English name/instructions of catalog exercises (null for custom ones). */
  name_en?: string | null;
  instructions_en?: string | null;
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

/** Columns of an exercise row, for selects that embed exercises. */
export const EXERCISE_COLUMNS =
  "id, name, name_en, muscle_group, secondary_muscles, equipment, category, difficulty, instructions, instructions_en, tips, image_url, is_custom, met, seconds_per_rep";

// Name and instructions come in the active language: the catalog has English columns
// (name_en/instructions_en); the Portuguese ones are the original and the fallback.
export function mapExercise(r: ExerciseRow): Exercise {
  const en = currentLanguage() === "en";
  return {
    id: r.id,
    name: (en && r.name_en) || r.name,
    muscleGroup: r.muscle_group,
    secondaryMuscles: r.secondary_muscles,
    equipment: r.equipment,
    category: r.category,
    difficulty: r.difficulty,
    instructions: (en && r.instructions_en) || r.instructions,
    tips: r.tips,
    imageUrl: r.image_url,
    isCustom: r.is_custom,
    met: r.met != null ? Number(r.met) : null,
    secondsPerRep: r.seconds_per_rep != null ? Number(r.seconds_per_rep) : null,
  };
}

export async function fetchExercises(
  filters?: ExerciseFilters,
): Promise<Exercise[]> {
  let query = supabase.from("exercises").select(EXERCISE_COLUMNS);

  if (filters?.muscleGroup)
    query = query.eq("muscle_group", filters.muscleGroup);
  if (filters?.equipment) query = query.eq("equipment", filters.equipment);
  if (filters?.search) {
    // Matches the name in either language. Characters that are syntax in a PostgREST
    // or() filter are dropped from the term.
    const term = filters.search.replace(/[,()*%\\"]/g, " ").trim();
    if (term) query = query.or(`name.ilike.*${term}*,name_en.ilike.*${term}*`);
  }

  const { data, error } = await query;
  if (error) throw error;
  const lang = currentLanguage();
  return (data as unknown as ExerciseRow[])
    .map(mapExercise)
    .sort((a, b) => a.name.localeCompare(b.name, lang));
}

export async function fetchExercise(id: string): Promise<Exercise | null> {
  const { data, error } = await supabase
    .from("exercises")
    .select(EXERCISE_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapExercise(data as unknown as ExerciseRow) : null;
}

export async function createCustomExercise(input: {
  name: string;
  muscleGroup: string;
  equipment: string;
  category: string;
  difficulty: string;
  secondaryMuscles?: string[];
  instructions?: string;
  tips?: string[];
}): Promise<Exercise> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new AppError(i18n.t("common:errors.notAuthenticated"));

  const { data, error } = await supabase
    .from("exercises")
    .insert({
      name: input.name,
      muscle_group: input.muscleGroup,
      equipment: input.equipment,
      category: input.category,
      difficulty: input.difficulty,
      secondary_muscles: input.secondaryMuscles ?? [],
      instructions: input.instructions ?? "",
      tips: input.tips ?? [],
      is_custom: true,
      created_by_id: user.id,
    })
    .select(EXERCISE_COLUMNS)
    .single();
  if (error) throw error;
  return mapExercise(data as unknown as ExerciseRow);
}
