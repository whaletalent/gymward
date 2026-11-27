// Single source of truth for React Query keys. Use these constants in queries
// and invalidations to avoid string-typo drift.
export const queryKeys = {
  userStats: ["userStats"] as const,
  weekProgress: ["weekProgress"] as const,
  achievementsCatalog: ["achievementsCatalog"] as const,
  unlockedAchievements: ["unlockedAchievements"] as const,
  workouts: ["workouts"] as const,
  exercises: ["exercises"] as const,
  assessment: ["assessment"] as const,
  lastSessionWorkout: ["lastSessionWorkout"] as const,
  // Social
  myUsername: ["myUsername"] as const,
  leaderboard: ["leaderboard"] as const,
  friends: ["friends"] as const,
  friendRequests: ["friendRequests"] as const,
  userSearch: ["userSearch"] as const,
  publicProfile: ["publicProfile"] as const,
  userRank: ["userRank"] as const,
};
