// app/src/app/exercise/[id].tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { theme } from "../../theme";
import { useExercise } from "../../hooks/useExercises";
import { AnimatedExerciseImage } from "../../components/AnimatedExerciseImage";

const difficultyColor: Record<string, string> = {
  Iniciante: theme.colors.secondary,
  Intermediário: theme.colors.warning,
  Avançado: theme.colors.danger,
};

const headerOptions = {
  headerShown: true,
  headerStyle: { backgroundColor: theme.colors.surface },
  headerTintColor: theme.colors.text,
};

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: exercise, isLoading } = useExercise(String(id));
  const { width } = useWindowDimensions();

  if (isLoading || !exercise) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={{ ...headerOptions, title: "Exercício" }} />
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  const instructionParas = exercise.instructions
    ? exercise.instructions.split("\n").map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ ...headerOptions, title: exercise.name }} />

      <AnimatedExerciseImage
        imageUrl={exercise.imageUrl}
        muscleGroup={exercise.muscleGroup}
        size={width}
      />

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{exercise.name}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: difficultyColor[exercise.difficulty] || theme.colors.textMuted },
            ]}
          >
            <Text style={styles.badgeText}>{exercise.difficulty}</Text>
          </View>
        </View>

        <View style={styles.chips}>
          <Text style={styles.chip}>{exercise.muscleGroup}</Text>
          {exercise.secondaryMuscles.map((m) => (
            <Text key={m} style={styles.chip}>{m}</Text>
          ))}
          <Text style={styles.chip}>{exercise.equipment}</Text>
          <Text style={styles.chip}>{exercise.category}</Text>
        </View>

        {instructionParas.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instruções</Text>
            {instructionParas.map((p, i) => (
              <Text key={i} style={styles.paragraph}>{p}</Text>
            ))}
          </View>
        ) : null}

        {exercise.tips.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Dicas</Text>
            {exercise.tips.map((t, i) => (
              <View key={i} style={styles.tipRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.tipText}>{t}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingBottom: theme.spacing.xxl },
  center: { alignItems: "center", justifyContent: "center" },
  body: { padding: theme.spacing.lg },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
  },
  name: {
    flex: 1,
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.borderRadius.sm },
  badgeText: { fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, color: theme.colors.background },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm, marginBottom: theme.spacing.lg },
  chip: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textMuted,
    backgroundColor: theme.colors.surfaceLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  section: { marginBottom: theme.spacing.lg },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  paragraph: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    marginBottom: theme.spacing.sm,
  },
  tipRow: { flexDirection: "row", marginBottom: theme.spacing.xs },
  bullet: { color: theme.colors.primary, fontSize: theme.fontSize.md, marginRight: theme.spacing.sm },
  tipText: { flex: 1, fontSize: theme.fontSize.md, color: theme.colors.textSecondary, lineHeight: 22 },
});
