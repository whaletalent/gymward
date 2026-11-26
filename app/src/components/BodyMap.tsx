import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { MuscleGroup } from "../types";

interface BodyMapProps {
  onSelectMuscle: (muscle: MuscleGroup) => void;
  selectedMuscle: MuscleGroup | null;
  trainedMuscles?: MuscleGroup[];
}

const MUSCLES: { label: string; muscle: MuscleGroup }[] = [
  { label: "Peito", muscle: "Peito" },
  { label: "Costas", muscle: "Costas" },
  { label: "Ombros", muscle: "Ombros" },
  { label: "Bíceps", muscle: "Bíceps" },
  { label: "Tríceps", muscle: "Tríceps" },
  { label: "Antebraço", muscle: "Antebraço" },
  { label: "Abdômen", muscle: "Abdômen" },
  { label: "Quadríceps", muscle: "Quadríceps" },
  { label: "Posterior", muscle: "Posterior" },
  { label: "Glúteos", muscle: "Glúteos" },
  { label: "Panturrilha", muscle: "Panturrilha" },
];

export function BodyMap({ onSelectMuscle, selectedMuscle, trainedMuscles = [] }: BodyMapProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Toque em um músculo</Text>
      <View style={styles.grid}>
        {MUSCLES.map((m) => {
          const isSelected = selectedMuscle === m.muscle;
          const isTrained = trainedMuscles.includes(m.muscle);

          return (
            <TouchableOpacity
              key={m.muscle}
              style={[
                styles.muscle,
                isSelected && styles.muscleSelected,
                isTrained && !isSelected && styles.muscleTrained,
              ]}
              onPress={() => onSelectMuscle(m.muscle)}
              activeOpacity={0.7}
            >
              <Text style={[styles.muscleText, isSelected && styles.muscleTextSelected]}>
                {m.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: theme.spacing.lg },
  title: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.md,
    fontFamily: theme.fonts.title,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.spacing.sm,
  },
  muscle: {
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  muscleSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  muscleTrained: { borderColor: theme.colors.secondary },
  muscleText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semibold },
  muscleTextSelected: { color: theme.colors.onAccent },
});
