// app/src/app/exercise/[id].tsx
import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator, useWindowDimensions } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { AccentCard } from "../../components/ui/AccentCard";
import { riseIn } from "../../components/ui/entering";
import { Stack, useLocalSearchParams, router } from "expo-router";
import { theme } from "../../theme";
import { useExercise } from "../../hooks/useExercises";
import { useAssessment } from "../../hooks/useAssessment";
import { exerciseMet, exerciseKcalPerMin, exerciseKcalPerRep, exerciseKcalPerSet } from "../../utils/metrics";
import { AnimatedExerciseImage } from "../../components/AnimatedExerciseImage";

const difficultyColor: Record<string, string> = {
  Iniciante: theme.colors.green,
  Intermediário: theme.colors.yellow,
  Avançado: theme.colors.coral,
};

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace("/(tabs)/workouts");
}

function BackButton({ top }: { top: number }) {
  return (
    <PressableScale
      style={[styles.back, { top }]}
      onPress={goBack}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
    >
      <Icon name="chevron-left" size={20} color={theme.colors.text} strokeWidth={2} />
    </PressableScale>
  );
}

// Tag somente leitura (não pressionável), visual igual ao Chip da prancha.
function Tag({ label, primary }: { label: string; primary?: boolean }) {
  return (
    <View style={[styles.tag, primary ? styles.tagPrimary : styles.tagOutline]}>
      <Text style={primary ? styles.tagPrimaryText : styles.tagText}>{label}</Text>
    </View>
  );
}

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: exercise, isLoading } = useExercise(String(id));
  const { data: assessment } = useAssessment();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (isLoading || !exercise) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={{ headerShown: false }} />
        <BackButton top={insets.top + 8} />
        <ActivityIndicator color={theme.colors.green} size="large" />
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
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.hero, { height: width }]}>
        <AnimatedExerciseImage
          imageUrl={exercise.imageUrl}
          muscleGroup={exercise.muscleGroup}
          size={width}
        />
        <BackButton top={insets.top + 8} />
      </View>

      <View style={styles.body}>
        <Animated.View entering={riseIn(0)} style={styles.titleRow}>
          <Text variant="display" accessibilityRole="header" style={styles.name}>{exercise.name}</Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: difficultyColor[exercise.difficulty] || theme.colors.textMuted },
            ]}
          >
            <Text style={styles.badgeText}>{exercise.difficulty}</Text>
          </View>
        </Animated.View>

        <Animated.View entering={riseIn(1)} style={styles.chips}>
          <Tag label={exercise.muscleGroup} primary />
          {exercise.secondaryMuscles.map((m) => (
            <Tag key={m} label={m} />
          ))}
          <Tag label={exercise.equipment} />
          <Tag label={exercise.category} />
        </Animated.View>

        <Animated.View entering={riseIn(2)}>
          {calories ? (
            <AccentCard color={theme.colors.coral} radius={26} style={styles.calCard}>
              <Text style={styles.calTitle}>Gasto calórico (estimativa)</Text>
              {calories.mode === "min" ? (
                <View style={styles.calGrid}>
                  <View style={styles.calCell}>
                    <Text variant="display" style={styles.calValue}>≈ {calories.perMin}</Text>
                    <Text style={styles.calLabel}>kcal por minuto</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.calGrid}>
                  <View style={styles.calCell}>
                    <Text variant="display" style={styles.calValue}>≈ {calories.perRep}</Text>
                    <Text style={styles.calLabel}>kcal por repetição</Text>
                  </View>
                  <View style={styles.calCell}>
                    <Text variant="display" style={styles.calValue}>≈ {calories.perSet}</Text>
                    <Text style={styles.calLabel}>kcal por série (12 reps)</Text>
                  </View>
                </View>
              )}
              <Text style={styles.calNote}>Estimativa baseada no seu peso e no tipo de exercício.</Text>
            </AccentCard>
          ) : (
            <View style={styles.section}>
              <Text variant="display" style={styles.sectionTitle}>Gasto calórico (estimativa)</Text>
              <PressableScale
                variant="card"
                style={styles.calCta}
                onPress={() => router.push("/assessment")}
                accessibilityRole="link"
              >
                <Text style={styles.calCtaText}>Complete sua avaliação física para ver as calorias estimadas</Text>
              </PressableScale>
            </View>
          )}
        </Animated.View>

        {instructionParas.length > 0 ? (
          <Animated.View entering={riseIn(3)} style={styles.section}>
            <Text variant="display" style={styles.sectionTitle}>Instruções</Text>
            {instructionParas.map((p, i) => (
              <Text key={i} style={styles.paragraph}>{p}</Text>
            ))}
          </Animated.View>
        ) : null}

        {exercise.tips.length > 0 ? (
          <Animated.View entering={riseIn(4)} style={styles.section}>
            <Text variant="display" style={styles.sectionTitle}>Dicas</Text>
            {exercise.tips.map((t, i) => (
              <View key={i} style={styles.tipRow}>
                <Text style={styles.paragraph}>•</Text>
                <Text style={[styles.paragraph, styles.tipText]}>{t}</Text>
              </View>
            ))}
          </Animated.View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { paddingBottom: theme.spacing.xxl },
  center: { alignItems: "center", justifyContent: "center" },
  hero: {
    overflow: "hidden",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    backgroundColor: theme.colors.surface,
  },
  back: {
    position: "absolute",
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { paddingHorizontal: 20, paddingTop: 20, gap: 14 },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  name: { flex: 1, fontSize: 26, lineHeight: 29, fontWeight: "700", color: theme.colors.text },
  badge: { height: 30, paddingHorizontal: 12, borderRadius: theme.radius.pill, justifyContent: "center" },
  badgeText: { fontSize: 13, fontWeight: "700", color: theme.colors.onAccent },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  tag: { height: 32, paddingHorizontal: 12, borderRadius: theme.radius.pill, justifyContent: "center" },
  tagPrimary: { backgroundColor: theme.colors.blue },
  tagOutline: { borderWidth: 1, borderColor: theme.colors.borderStrong },
  tagPrimaryText: { fontSize: 13, fontWeight: "700", color: theme.colors.onAccent },
  tagText: { fontSize: 13, color: theme.colors.chipText },
  calCard: { paddingVertical: 16, paddingHorizontal: 18, gap: 10 },
  calTitle: { fontSize: 13, fontWeight: "700", color: theme.colors.inkCoral },
  calGrid: { flexDirection: "row", gap: 12 },
  calCell: { flex: 1 },
  calValue: { fontSize: 28, lineHeight: 28, fontWeight: "700", color: theme.colors.onAccent },
  calLabel: { fontSize: 13, fontWeight: "600", color: theme.colors.onAccent },
  calNote: { fontSize: 12, fontWeight: "600", color: theme.colors.inkCoral },
  section: { gap: 6 },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: theme.colors.text },
  paragraph: { fontSize: 15, lineHeight: 22.5, color: theme.colors.chipText },
  tipRow: { flexDirection: "row", gap: 8 },
  tipText: { flex: 1 },
  calCta: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.tileSm,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.green,
  },
  calCtaText: { fontSize: 14, color: theme.colors.green, fontWeight: "600" },
});
