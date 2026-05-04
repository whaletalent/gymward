import { Achievement } from "../types";

// Border colors por tier (bronze/silver/gold/platinum).
// Compartilhado entre WorkoutSummary, AchievementGrid (T8) e qualquer card de conquista.
export const TIER_BORDER: Record<Achievement["tier"], string> = {
  bronze: "#cd7f32",
  silver: "#c0c0c0",
  gold: "#ffd700",
  platinum: "#e5e4e2",
};
