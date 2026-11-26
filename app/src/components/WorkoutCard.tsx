import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { Workout } from "../types";
import { useAssessment } from "../hooks/useAssessment";
import { workoutKcal } from "../utils/metrics";

interface WorkoutCardProps {
  workout: Workout;
  onPress: (workout: Workout) => void;
  onStart: (workout: Workout) => void;
}

const DAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function WorkoutCard({ workout, onPress, onStart }: WorkoutCardProps) {
  const { data: assessment } = useAssessment();
  const weight = assessment?.weightKg ?? null;
  const kcal = weight != null ? Math.round(workoutKcal(workout.exercises, weight)) : null;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(workout)} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.name}>{workout.name}</Text>
        <Text style={styles.count}>
          {workout.exercises.length} exercícios{kcal != null ? ` · ≈ ${kcal} kcal` : ""}
        </Text>
      </View>

      {workout.dayOfWeek.length > 0 && (
        <View style={styles.days}>
          {workout.dayOfWeek.map((d) => (
            <Text key={d} style={styles.day}>{DAY_LABELS[d]}</Text>
          ))}
        </View>
      )}

      <View style={styles.exercises}>
        {workout.exercises.slice(0, 3).map((we) => (
          <Text key={we.id} style={styles.exerciseName}>
            {we.exercise.name} — {we.targetSets}x{we.targetReps}
          </Text>
        ))}
        {workout.exercises.length > 3 && (
          <Text style={styles.more}>+{workout.exercises.length - 3} mais</Text>
        )}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={() => onStart(workout)} activeOpacity={0.8}>
        <Text style={styles.startBtnText}>INICIAR</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm },
  name: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text, fontFamily: theme.fonts.title },
  count: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted },
  days: { flexDirection: "row", gap: theme.spacing.xs, marginBottom: theme.spacing.sm },
  day: { fontSize: theme.fontSize.xs, color: theme.colors.primary, backgroundColor: theme.colors.card, paddingHorizontal: 6, paddingVertical: 2, borderRadius: theme.borderRadius.sm },
  exercises: { marginBottom: theme.spacing.md },
  exerciseName: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: 2 },
  more: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, fontStyle: "italic" },
  startBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, paddingVertical: 10, alignItems: "center" },
  startBtnText: { color: theme.colors.onAccent, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.extrabold, letterSpacing: 1 },
});
