// app/src/app/exercise/[id].tsx
import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import { Text } from "../../components/ui/Text";
import { Stack, useLocalSearchParams, router } from "expo-router";
import { theme } from "../../theme";
import { useExercise } from "../../hooks/useExercises";
import { useAssessment } from "../../hooks/useAssessment";
import { exerciseMet, exerciseKcalPerMin, exerciseKcalPerRep, exerciseKcalPerSet } from "../../utils/metrics";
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
  const { data: assessment } = useAssessment();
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

  const weight = assessment?.weightKg ?? null;
  // Cardio é baseado em tempo → kcal por minuto; demais (força/alongamento) → kcal por rep/série.
  let calories:
    | { mode: "min"; perMin: string }
    | { mode: "rep"; perRep: string; perSet: string }
    | null = null;
  if (weight != null) {
    const met = exerciseMet(exercise.category, exercise.equipment);
    if (exercise.category === "Cardio") {
      calories = { mode: "min", perMin: exerciseKcalPerMin(met, weight).toFixed(1) };
    } else {
      const perRep = exerciseKcalPerRep(met, weight);
      calories = { mode: "rep", perRep: perRep.toFixed(2), perSet: exerciseKcalPerSet(perRep).toFixed(0) };
    }
  }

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

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gasto calórico (estimativa)</Text>
          {calories ? (
            <>
              {calories.mode === "min" ? (
                <Text style={styles.paragraph}>≈ {calories.perMin} kcal por minuto</Text>
              ) : (
                <>
                  <Text style={styles.paragraph}>≈ {calories.perRep} kcal por repetição</Text>
                  <Text style={styles.paragraph}>≈ {calories.perSet} kcal por série (12 reps)</Text>
                </>
              )}
              <Text style={styles.calNote}>Estimativa baseada no seu peso e no tipo de exercício.</Text>
            </>
          ) : (
            <TouchableOpacity style={styles.calCta} onPress={() => router.push("/assessment")} activeOpacity={0.8}>
              <Text style={styles.calCtaText}>Complete sua avaliação física para ver as calorias estimadas</Text>
            </TouchableOpacity>
          )}
        </View>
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
    fontFamily: theme.fonts.title,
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
    fontFamily: theme.fonts.title,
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
  calNote: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, marginTop: theme.spacing.xs, fontStyle: "italic" },
  calCta: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.primary },
  calCtaText: { fontSize: theme.fontSize.sm, color: theme.colors.primary, fontWeight: theme.fontWeight.semibold },
});
