import { supabase } from "./supabase";
import { UserStats, Achievement } from "../types";
import i18n from "../i18n";
import { AppError } from "../utils/appError";

interface UserStatsRow {
  user_id: string;
  total_xp: number;
  current_streak_weeks: number;
  longest_streak_weeks: number;
  total_workouts: number;
  total_volume_kg: number;
  unique_exercises: number;
  muscle_groups: string[];
  total_pr_events: number;
  last_workout_at: string | null;
  // computed fields do PostgREST (ver migration level_info_server_side)
  level: number;
  level_xp_start: number;
  level_xp_next: number;
  // current_streak_weeks is only written when a workout is finished; this one is computed now.
  live_streak_weeks: number;
}

interface AchievementRow {
  id: string;
  name: string;
  description: string;
  category: string;
  tier: string;
  threshold: number;
  xp_reward: number;
  icon: string;
  sort_order: number;
}

function mapStats(r: UserStatsRow): UserStats {
  return {
    userId: r.user_id,
    totalXp: r.total_xp,
    levelInfo: {
      level: r.level,
      levelXpStart: r.level_xp_start,
      levelXpNext: r.level_xp_next,
    },
    currentStreakWeeks: r.live_streak_weeks,
    longestStreakWeeks: r.longest_streak_weeks,
    totalWorkouts: r.total_workouts,
    totalVolumeKg: Number(r.total_volume_kg),
    uniqueExercises: r.unique_exercises,
    muscleGroups: r.muscle_groups,
    totalPrEvents: r.total_pr_events,
    lastWorkoutAt: r.last_workout_at,
  };
}

function mapAchievement(r: AchievementRow): Achievement {
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    category: r.category as Achievement["category"],
    tier: r.tier as Achievement["tier"],
    threshold: Number(r.threshold),
    xpReward: r.xp_reward,
    icon: r.icon,
    sortOrder: r.sort_order,
  };
}

export async function fetchUserStats(): Promise<UserStats> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new AppError(i18n.t("common:errors.notAuthenticated"));

  const { data, error } = await supabase
    .from("user_stats")
    .select("*, level, level_xp_start, level_xp_next, live_streak_weeks")
    .eq("user_id", user.id)
    .single();
  if (error) throw error;

  return mapStats(data as UserStatsRow);
}

export async function fetchAchievementsCatalog(): Promise<Achievement[]> {
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as AchievementRow[]).map(mapAchievement);
}

export async function fetchUnlockedAchievementIds(
  userId?: string,
): Promise<Set<string>> {
  let targetId = userId;
  if (!targetId) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return new Set();
    targetId = user.id;
  }

  const { data, error } = await supabase
    .from("user_achievements")
    .select("achievement_id")
    .eq("user_id", targetId);
  if (error) throw error;

  return new Set(
    (data as { achievement_id: string }[]).map((r) => r.achievement_id),
  );
}

export async function fetchWeekProgress(): Promise<number> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return 0;

  const { data, error } = await supabase
    .from("workout_sessions")
    .select("id, started_at, finished_at")
    .eq("user_id", user.id)
    .not("finished_at", "is", null);
  if (error) throw error;

  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day - 1));
  monday.setHours(0, 0, 0, 0);

  type SessionRow = {
    id: string;
    started_at: string;
    finished_at: string | null;
  };
  return ((data ?? []) as SessionRow[]).filter(
    (s) => new Date(s.started_at) >= monday,
  ).length;
}
