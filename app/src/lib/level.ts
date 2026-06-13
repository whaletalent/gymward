// app/src/lib/level.ts
// XP_total para começar o level N = 100 × (N-1)^1.7  (inverso de compute_level no banco)
export function xpForLevelStart(level: number): number {
  if (level <= 1) return 0;
  return Math.floor(100 * Math.pow(level - 1, 1.7));
}

export function computeLevel(xp: number): number {
  if (xp <= 0) return 1;
  return Math.floor(Math.pow(xp / 100, 1 / 1.7)) + 1;
}
