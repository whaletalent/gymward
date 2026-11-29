import { supabase } from "./supabase";
import { Assessment, SaveAssessmentInput } from "../types";
import i18n from "../i18n";
import { AppError } from "../utils/appError";

const COLS =
  "weight_kg, height_cm, birth_date, biological_sex, activity_level, goal, training_experience, postural_conditions, assessment_completed_at";

// Os 5 campos centrais que definem "avaliação completa".
function isComplete(i: SaveAssessmentInput): boolean {
  return (
    i.weightKg != null &&
    i.heightCm != null &&
    !!i.birthDate &&
    !!i.biologicalSex &&
    !!i.activityLevel
  );
}

export async function fetchAssessment(): Promise<Assessment | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select(COLS)
    .eq("id", user.id)
    .single();
  if (error) throw error;
  if (!data) return null;
  return {
    weightKg: data.weight_kg,
    heightCm: data.height_cm,
    birthDate: data.birth_date,
    biologicalSex: data.biological_sex,
    activityLevel: data.activity_level,
    goal: data.goal,
    trainingExperience: data.training_experience,
    posturalConditions: data.postural_conditions ?? [],
    completedAt: data.assessment_completed_at,
  };
}

export async function saveAssessment(
  input: SaveAssessmentInput,
): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new AppError(i18n.t("common:errors.notAuthenticated"));
  const { error } = await supabase
    .from("profiles")
    .update({
      weight_kg: input.weightKg,
      height_cm: input.heightCm,
      birth_date: input.birthDate,
      biological_sex: input.biologicalSex,
      activity_level: input.activityLevel,
      goal: input.goal,
      training_experience: input.trainingExperience,
      postural_conditions: input.posturalConditions,
      assessment_completed_at: isComplete(input)
        ? new Date().toISOString()
        : null,
    })
    .eq("id", user.id);
  if (error) throw error;
}
