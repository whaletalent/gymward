// A fórmula de level vive SÓ no Postgres (compute_level / xp_for_level_start).
// O servidor entrega LevelInfo (via user_stats computed fields e public_profiles);
// aqui só convertemos isso em progresso da barra — sem matemática de level.
import type { LevelInfo } from "../types";

export function levelProgress(totalXp: number, info: LevelInfo) {
  const xpInLevel = Math.max(0, totalXp - info.levelXpStart);
  const xpToNext = info.levelXpNext - info.levelXpStart;
  const progress = xpToNext > 0 ? Math.min(1, xpInLevel / xpToNext) : 0;
  return { level: info.level, xpInLevel, xpToNext, progress };
}
