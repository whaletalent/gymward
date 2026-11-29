import { supabase } from "./supabase";
import { Exercise } from "../types";

interface ExerciseFilters {
  muscleGroup?: string;
  equipment?: string;
  search?: string;
}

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

export async function fetchExercises(
  filters?: ExerciseFilters,
): Promise<Exercise[]> {
  let query = supabase
    .from("exercises")
    .select("*")
    .order("name", { ascending: true });

  if (filters?.muscleGroup)
    query = query.eq("muscle_group", filters.muscleGroup);
  if (filters?.equipment) query = query.eq("equipment", filters.equipment);
  if (filters?.search) query = query.ilike("name", `%${filters.search}%`);

  const { data, error } = await query;
  if (error) throw error;
  return (data as ExerciseRow[]).map(mapExercise);
}

export async function fetchExercise(id: string): Promise<Exercise | null> {
  const { data, error } = await supabase
    .from("exercises")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? mapExercise(data as ExerciseRow) : null;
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
  if (!user) throw new Error("Não autenticado");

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
    .select("*")
    .single();
  if (error) throw error;
  return mapExercise(data as ExerciseRow);
}
