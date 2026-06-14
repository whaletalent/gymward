// app/src/utils/muscleGroups.ts
// Cor de placeholder por grupo muscular (os 11 grupos do seed). Fallback p/ desconhecidos.
const MUSCLE_GROUP_COLORS: Record<string, string> = {
  "Peito": "#ef4444",
  "Costas": "#3b82f6",
  "Ombros": "#f59e0b",
  "Bíceps": "#a855f7",
  "Tríceps": "#ec4899",
  "Antebraço": "#14b8a6",
  "Abdômen": "#eab308",
  "Quadríceps": "#22c55e",
  "Posterior": "#06b6d4",
  "Glúteos": "#f97316",
  "Panturrilha": "#8b5cf6",
};

export function muscleGroupColor(group: string): string {
  return MUSCLE_GROUP_COLORS[group] ?? "#6b7280";
}
