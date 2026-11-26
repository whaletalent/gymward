import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { theme } from "../../theme";
import { useActiveWorkoutStore } from "../../stores/activeWorkoutStore";
import { fetchWorkout } from "../../services/workoutService";
import { SetRow } from "../../components/SetRow";
import { CardioRow } from "../../components/CardioRow";
import { RestTimer } from "../../components/RestTimer";
import { WorkoutSummary } from "../../components/WorkoutSummary";
import { Toast } from "../../components/Toast";
import { FinishSessionResult } from "../../types";
import { queryKeys } from "../../hooks/queryKeys";
import { syncStreakReminder } from "../../services/notifications";
import { useAssessment } from "../../hooks/useAssessment";
import { sessionKcal } from "../../utils/metrics";

export default function SessionScreen() {
  const { workoutId } = useLocalSearchParams<{ workoutId: string }>();
  const store = useActiveWorkoutStore();
  const queryClient = useQueryClient();
  const [finished, setFinished] = useState<FinishSessionResult | null>(null);
  const [prMessage, setPrMessage] = useState<string | null>(null);
  const { data: assessment } = useAssessment();

  useEffect(() => {
    if (!workoutId) return;
    fetchWorkout(workoutId).then(async (w) => {
      await store.startSession(w.id, w.name, w.exercises);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workoutId]);

  const currentExercise = store.exercises[store.currentExerciseIndex];
  const exerciseSets = store.sets.filter(
    (s) => s.exerciseId === currentExercise?.exerciseId
  );
  const isCardio = currentExercise?.exercise.category === "Cardio";

  const handleCompleteSet = async (exerciseId: string, setNumber: number) => {
    await store.completeSet(exerciseId, setNumber);

    const we = store.exercises.find((e) => e.exerciseId === exerciseId);
    if (we) store.startRest(we.restSeconds);

    // Lê o set DEPOIS do completeSet: os fallbacks "✓ aceita o alvo" já foram aplicados.
    const done = useActiveWorkoutStore.getState().sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber
    );
    if (done?.actualWeight && done?.actualReps) {
      const vol = done.actualWeight * done.actualReps;
      if (store.registerPotentialPR(exerciseId, vol)) {
        const name = we?.exercise.name ?? "Exercício";
        setPrMessage(`🎉 Novo recorde! ${name} — ${done.actualWeight} kg × ${done.actualReps}`);
      }
    }
  };

  const handleFinish = async () => {
    try {
      const result = await store.finishSession();
      queryClient.invalidateQueries({ queryKey: queryKeys.userStats });
      queryClient.invalidateQueries({ queryKey: queryKeys.unlockedAchievements });
      queryClient.invalidateQueries({ queryKey: queryKeys.weekProgress });
      queryClient.invalidateQueries({ queryKey: queryKeys.workouts });
      queryClient.invalidateQueries({ queryKey: queryKeys.lastSessionWorkout });
      setFinished(result);
      syncStreakReminder();
    } catch (e) {
      Alert.alert(
        "Erro ao finalizar",
        "Não conseguimos salvar o resumo. Suas séries já estão salvas — pode tentar de novo.",
        [
          { text: "Tentar de novo", onPress: handleFinish },
          { text: "Cancelar", style: "cancel" },
        ],
      );
    }
  };

  const handleDone = () => {
    store.reset();
    router.replace("/(tabs)/home");
  };

  if (finished) {
    const weight = assessment?.weightKg ?? null;
    const kcalEstimate =
      weight != null
        ? sessionKcal(
            store.sets
              .filter((s) => s.completed)
              .map((s) => {
                const we = store.exercises.find((e) => e.exerciseId === s.exerciseId);
                return {
                  category: we?.exercise.category ?? "",
                  equipment: we?.exercise.equipment ?? "",
                  actualReps: s.actualReps,
                  actualDurationMin: s.actualDurationMin,
                };
              }),
            finished.durationSec,
            weight,
          )
        : null;
    return (
      <WorkoutSummary
        workoutName={store.workoutName}
        result={finished}
        kcalEstimate={kcalEstimate}
        onDone={handleDone}
      />
    );
  }

  if (!currentExercise) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>Carregando treino...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Toast message={prMessage} visible={!!prMessage} onHide={() => setPrMessage(null)} />
      {store.isResting && (
        <RestTimer
          seconds={store.restSeconds}
          onFinish={() => store.stopRest()}
          onSkip={() => store.stopRest()}
        />
      )}

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.workoutName}>{store.workoutName}</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
          {store.exercises.map((we, i) => (
            <TouchableOpacity
              key={we.id}
              style={[styles.tab, i === store.currentExerciseIndex && styles.tabActive]}
              onPress={() => store.setCurrentExercise(i)}
            >
              <Text style={[styles.tabText, i === store.currentExerciseIndex && styles.tabTextActive]}>
                {we.exercise.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.exerciseHeader}>
          <Text style={styles.exerciseName}>{currentExercise.exercise.name}</Text>
          <Text style={styles.exerciseMeta}>
            {isCardio
              ? `${currentExercise.durationMinutes ?? 10} min — ${currentExercise.restSeconds}s descanso`
              : `${currentExercise.targetSets}x${currentExercise.targetReps}${
                  currentExercise.targetWeight ? ` @ ${currentExercise.targetWeight} kg` : ""
                } — ${currentExercise.restSeconds}s descanso`}
          </Text>
        </View>

        {isCardio ? (
          exerciseSets[0] && (
            <CardioRow
              targetDurationMin={exerciseSets[0].targetDurationMin ?? 10}
              actualDurationMin={exerciseSets[0].actualDurationMin}
              completed={exerciseSets[0].completed}
              onChangeDuration={(m) =>
                store.updateSet(currentExercise.exerciseId, 1, { actualDurationMin: m })
              }
              onComplete={() => handleCompleteSet(currentExercise.exerciseId, 1)}
            />
          )
        ) : (
          <>
            <View style={styles.setsHeader}>
              <Text style={styles.setsHeaderText}>Série</Text>
              <Text style={styles.setsHeaderText}>Peso</Text>
              <Text style={styles.setsHeaderText}></Text>
              <Text style={styles.setsHeaderText}>Reps</Text>
              <Text style={styles.setsHeaderText}></Text>
            </View>

            {exerciseSets.map((s) => (
              <SetRow
                key={`${s.exerciseId}-${s.setNumber}`}
                setNumber={s.setNumber}
                targetReps={s.targetReps}
                targetWeight={s.targetWeight}
                actualReps={s.actualReps}
                actualWeight={s.actualWeight}
                completed={s.completed}
                onChangeWeight={(w) => store.updateSet(s.exerciseId, s.setNumber, { actualWeight: w })}
                onChangeReps={(r) => store.updateSet(s.exerciseId, s.setNumber, { actualReps: r })}
                onComplete={() => handleCompleteSet(s.exerciseId, s.setNumber)}
              />
            ))}
          </>
        )}

        <View style={styles.nav}>
          {store.currentExerciseIndex > 0 && (
            <TouchableOpacity
              style={styles.navBtn}
              onPress={() => store.setCurrentExercise(store.currentExerciseIndex - 1)}
            >
              <Text style={styles.navBtnText}>← Anterior</Text>
            </TouchableOpacity>
          )}

          {store.currentExerciseIndex < store.exercises.length - 1 ? (
            <TouchableOpacity
              style={[styles.navBtn, styles.navBtnPrimary]}
              onPress={() => store.setCurrentExercise(store.currentExerciseIndex + 1)}
            >
              <Text style={[styles.navBtnText, styles.navBtnTextPrimary]}>Próximo →</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.navBtn, styles.finishBtn]}
              onPress={handleFinish}
            >
              <Text style={[styles.navBtnText, styles.finishBtnText]}>FINALIZAR TREINO</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg },
  loading: { color: theme.colors.textMuted, textAlign: "center", marginTop: 100, fontSize: theme.fontSize.lg },
  workoutName: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.md },
  tabs: { marginBottom: theme.spacing.lg, flexGrow: 0 },
  tab: {
    backgroundColor: theme.colors.surface, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg, marginRight: theme.spacing.sm,
  },
  tabActive: { backgroundColor: theme.colors.primary },
  tabText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semibold },
  tabTextActive: { color: theme.colors.onAccent },
  exerciseHeader: { marginBottom: theme.spacing.lg },
  exerciseName: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text },
  exerciseMeta: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  setsHeader: { flexDirection: "row", paddingHorizontal: theme.spacing.sm, marginBottom: theme.spacing.sm, gap: theme.spacing.sm },
  setsHeaderText: { color: theme.colors.textMuted, fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.bold, textTransform: "uppercase" },
  nav: { flexDirection: "row", justifyContent: "space-between", marginTop: theme.spacing.xl, gap: theme.spacing.md },
  navBtn: {
    flex: 1, backgroundColor: theme.colors.surface, paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md, alignItems: "center",
  },
  navBtnPrimary: { backgroundColor: theme.colors.primary },
  navBtnText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  navBtnTextPrimary: { color: theme.colors.onAccent },
  finishBtn: { backgroundColor: theme.colors.secondary },
  finishBtnText: { color: theme.colors.background, fontWeight: theme.fontWeight.extrabold, letterSpacing: 1 },
});
