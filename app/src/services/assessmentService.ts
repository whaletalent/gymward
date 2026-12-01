import { supabase } from "./supabase";
import { Assessment, SaveAssessmentInput } from "../types";
import i18n from "../i18n";
import { AppError } from "../utils/appError";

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
  // Through an RPC: the assessment columns of `profiles` are not readable by clients, so other
  // users cannot read them (see migration security_hardening).
  const { data, error } = await supabase.rpc("get_my_assessment").maybeSingle<{
    weight_kg: number | null;
    height_cm: number | null;
    birth_date: string | null;
    biological_sex: Assessment["biologicalSex"];
    activity_level: Assessment["activityLevel"];
    goal: Assessment["goal"];
    training_experience: Assessment["trainingExperience"];
    postural_conditions: string[] | null;
    assessment_completed_at: string | null;
  }>();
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
