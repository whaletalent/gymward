// Single source of truth for React Query keys. Use these constants in queries
// and invalidations to avoid string-typo drift.
export const queryKeys = {
  userStats: ["userStats"] as const,
  weekProgress: ["weekProgress"] as const,
  achievementsCatalog: ["achievementsCatalog"] as const,
  unlockedAchievements: ["unlockedAchievements"] as const,
  workouts: ["workouts"] as const,
  exercises: ["exercises"] as const,
};
