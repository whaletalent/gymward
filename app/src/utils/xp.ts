// Single source of truth for XP/level calculations on the client side.
// Mirrors the Postgres compute_level function:
//   XP_total to start level N = 100 * (N-1)^1.7
//   Level(xp) = floor((xp/100)^(1/1.7)) + 1, min 1.

export function xpForLevelStart(level: number): number {
  if (level <= 1) return 0;
  return Math.floor(100 * Math.pow(level - 1, 1.7));
}

export function computeLevel(xp: number): number {
  if (xp <= 0) return 1;
  return Math.floor(Math.pow(xp / 100, 1 / 1.7)) + 1;
}

export function levelProgress(xp: number) {
  const level = computeLevel(xp);
  const xpThisLevel = xpForLevelStart(level);
  const xpNextLevel = xpForLevelStart(level + 1);
  const xpInLevel = xp - xpThisLevel;
  const xpToNext = xpNextLevel - xpThisLevel;
  const progress = xpToNext > 0 ? Math.min(1, xpInLevel / xpToNext) : 0;
  return { level, xpInLevel, xpToNext, progress };
}
