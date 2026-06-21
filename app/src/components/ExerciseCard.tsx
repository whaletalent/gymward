// app/src/components/ExerciseCard.tsx
import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { Exercise } from "../types";
import { ExerciseImage } from "./ExerciseImage";

interface ExerciseCardProps {
  exercise: Exercise;
  onPress: (exercise: Exercise) => void;
}

const difficultyColor = {
  Iniciante: theme.colors.secondary,
  Intermediário: theme.colors.warning,
  Avançado: theme.colors.danger,
};

export function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(exercise)} activeOpacity={0.7}>
      <ExerciseImage imageUrl={exercise.imageUrl} muscleGroup={exercise.muscleGroup} size={64} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{exercise.name}</Text>
          <View style={[styles.badge, { backgroundColor: difficultyColor[exercise.difficulty as keyof typeof difficultyColor] || theme.colors.textMuted }]}>
            <Text style={styles.badgeText}>{exercise.difficulty}</Text>
          </View>
        </View>
        <View style={styles.tags}>
          <Text style={styles.tag}>{exercise.equipment}</Text>
          {exercise.secondaryMuscles.slice(0, 2).map((m) => (
            <Text key={m} style={styles.tag}>{m}</Text>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  content: { flex: 1, marginLeft: theme.spacing.md },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm },
  name: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text, flex: 1, fontFamily: theme.fonts.title },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: theme.borderRadius.sm, marginLeft: theme.spacing.sm },
  badgeText: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, color: theme.colors.background },
  tags: { flexDirection: "row", gap: theme.spacing.sm },
  tag: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, backgroundColor: theme.colors.surfaceLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: theme.borderRadius.sm },
});
