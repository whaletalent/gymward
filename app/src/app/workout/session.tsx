import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, ScrollView, Alert, Keyboard, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, useLocalSearchParams, router } from "expo-router";
import { useQueryClient } from "@tanstack/react-query";
import { Text } from "../../components/ui/Text";
import { Icon } from "../../components/ui/Icon";
import { Button } from "../../components/ui/Button";
import { PressableScale } from "../../components/ui/PressableScale";
import { theme } from "../../theme";
import { useActiveWorkoutStore } from "../../stores/activeWorkoutStore";
import { fetchWorkout } from "../../services/workoutService";
import { SetRow, SET_GRID } from "../../components/SetRow";
import { CardioRow } from "../../components/CardioRow";
import { RestScreen } from "../../components/session/RestScreen";
import { ExerciseTabs } from "../../components/session/ExerciseTabs";
import { AnimatedExerciseImage } from "../../components/AnimatedExerciseImage";
import { WorkoutSummary } from "../../components/WorkoutSummary";
import { Toast } from "../../components/Toast";
import { FinishSessionResult } from "../../types";
import { queryKeys } from "../../hooks/queryKeys";
import { syncStreakReminder } from "../../services/notifications";
import { useAssessment } from "../../hooks/useAssessment";
import { sessionKcal } from "../../utils/metrics";

function exitSession() {
  if (router.canGoBack()) router.back();
  else router.replace("/(tabs)/home");
}

export default function SessionScreen() {
  const { workoutId } = useLocalSearchParams<{ workoutId: string }>();
  const store = useActiveWorkoutStore();
  const queryClient = useQueryClient();
  const [finished, setFinished] = useState<FinishSessionResult | null>(null);
  const [finishing, setFinishing] = useState(false);
  const [prMessage, setPrMessage] = useState<string | null>(null);
  const { data: assessment } = useAssessment();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // Séries com gravação em andamento — evita duplo ✓ (recordSet/descanso em dobro).
  const pending = useRef(new Set<string>());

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
  const isLastExercise = store.currentExerciseIndex >= store.exercises.length - 1;

  const handleCompleteSet = async (exerciseId: string, setNumber: number) => {
    const key = `${exerciseId}-${setNumber}`;
    if (pending.current.has(key)) return;
    pending.current.add(key);
    Keyboard.dismiss();
    try {
      await store.completeSet(exerciseId, setNumber);
    } finally {
      pending.current.delete(key);
    }

    // Lê o estado DEPOIS do completeSet: os fallbacks "✓ aceita o alvo" já foram aplicados.
    const after = useActiveWorkoutStore.getState();
    const we = store.exercises.find((e) => e.exerciseId === exerciseId);
    // Sem descanso depois da última série pendente do treino — a próxima ação é Finalizar.
    if (we && after.sets.some((s) => !s.completed)) store.startRest(we.restSeconds);

    const done = after.sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber
    );
    if (done?.actualWeight && done?.actualReps) {
      const vol = done.actualWeight * done.actualReps;
      if (store.registerPotentialPR(exerciseId, vol)) {
        const name = we?.exercise.name ?? "Exercício";
        setPrMessage(`${name} — ${done.actualWeight} kg × ${done.actualReps}`);
      }
    }
  };

  const handleFinish = async () => {
    setFinishing(true);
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
    } finally {
      setFinishing(false);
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
      <View style={[styles.container, styles.loadingWrap, { paddingTop: insets.top }]}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={styles.loading}>Carregando treino...</Text>
      </View>
    );
  }

  // Primeira série pendente do exercício = linha "atual" da prancha.
  const currentSetIdx = exerciseSets.findIndex((s) => !s.completed);
  const setNo = currentSetIdx === -1 ? exerciseSets.length : currentSetIdx + 1;

  // Card "A seguir" do descanso: próxima série pendente deste exercício, senão o próximo exercício pendente.
  let nextLabel: string | null = null;
  let nextImage: { imageUrl: string | null; muscleGroup: string } | null = null;
  if (store.isResting) {
    const nextSet = exerciseSets.find((s) => !s.completed);
    if (nextSet) {
      const w = nextSet.actualWeight ?? nextSet.targetWeight;
      const r = nextSet.actualReps ?? nextSet.targetReps;
      nextLabel = w > 0 ? `S${nextSet.setNumber} · ${w} kg × ${r}` : `S${nextSet.setNumber} · ${r} reps`;
      nextImage = { imageUrl: currentExercise.exercise.imageUrl, muscleGroup: currentExercise.exercise.muscleGroup };
    } else {
      const n = store.exercises.length;
      for (let k = 1; k < n; k++) {
        const we = store.exercises[(store.currentExerciseIndex + k) % n];
        if (store.sets.some((s) => s.exerciseId === we.exerciseId && !s.completed)) {
          nextLabel = we.exercise.name;
          nextImage = { imageUrl: we.exercise.imageUrl, muscleGroup: we.exercise.muscleGroup };
          break;
        }
      }
    }
  }

  // Imagem do exercício atual ao fundo; a folha clara sobe 60 px sobre ela.
  const heroH = Math.round(Math.min(width * 1.03, height * 0.47));
  const sheetTop = heroH - 60;
  // Sobra para esconder os cantos arredondados do componente de imagem.
  const imgSize = Math.max(width, heroH) + 32;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.hero, { height: heroH }]}>
        <View style={{ position: "absolute", top: -16, left: (width - imgSize) / 2 }}>
          <AnimatedExerciseImage
            imageUrl={currentExercise.exercise.imageUrl}
            muscleGroup={currentExercise.exercise.muscleGroup}
            size={imgSize}
          />
        </View>
      </View>

      <View style={[styles.topBar, { top: insets.top + 8 }]}>
        <PressableScale
          onPress={exitSession}
          accessibilityRole="button"
          accessibilityLabel="Sair do treino"
          style={styles.closeBtn}
        >
          <Icon name="close" size={18} strokeWidth={2.4} color={theme.colors.text} />
        </PressableScale>
        <View style={styles.titlePill}>
          <Text variant="display" style={styles.title} numberOfLines={1}>{store.workoutName}</Text>
        </View>
      </View>
      <View style={[styles.tabs, { top: insets.top + 64 }]}>
        <ExerciseTabs
          items={store.exercises.map((we) => ({ key: we.id, label: we.exercise.name }))}
          activeIndex={store.currentExerciseIndex}
          onSelect={(i) => store.setCurrentExercise(i)}
        />
      </View>

      <View style={[styles.sheet, { top: sheetTop }]}>
        <ScrollView
          contentContainerStyle={[styles.sheetContent, { paddingBottom: insets.bottom + 28 }]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.handle} />

          <View style={styles.exerciseHeader}>
            <View style={styles.exerciseTitles}>
              <Text variant="display" accessibilityRole="header" style={styles.exerciseName}>
                {currentExercise.exercise.name}
              </Text>
              <Text style={styles.exerciseMeta}>
                {isCardio
                  ? `${currentExercise.durationMinutes ?? 10} min — ${currentExercise.restSeconds}s descanso`
                  : `${currentExercise.targetSets}x${currentExercise.targetReps}${
                      currentExercise.targetWeight ? ` @ ${currentExercise.targetWeight} kg` : ""
                    } — ${currentExercise.restSeconds}s descanso`}
              </Text>
            </View>
            {!isCardio && exerciseSets.length > 0 ? (
              <Text variant="display" tabular style={styles.counter}>
                Série <Text variant="display" tabular style={styles.counterNo}>{setNo}</Text>/{exerciseSets.length}
              </Text>
            ) : null}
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
                <Text style={[styles.setsHeaderText, { width: SET_GRID.label }]}>Série</Text>
                <Text style={[styles.setsHeaderText, styles.flexCol]}>Peso</Text>
                <View style={{ width: SET_GRID.times }} />
                <Text style={[styles.setsHeaderText, styles.flexCol]}>Reps</Text>
                <View style={{ width: SET_GRID.check }} />
              </View>

              {exerciseSets.map((s, i) => (
                <SetRow
                  key={`${s.exerciseId}-${s.setNumber}`}
                  setNumber={s.setNumber}
                  targetReps={s.targetReps}
                  targetWeight={s.targetWeight}
                  actualReps={s.actualReps}
                  actualWeight={s.actualWeight}
                  completed={s.completed}
                  current={i === currentSetIdx}
                  onChangeWeight={(w) => store.updateSet(s.exerciseId, s.setNumber, { actualWeight: w })}
                  onChangeReps={(r) => store.updateSet(s.exerciseId, s.setNumber, { actualReps: r })}
                  onComplete={() => handleCompleteSet(s.exerciseId, s.setNumber)}
                />
              ))}
            </>
          )}

          <View style={styles.nav}>
            <PressableScale
              onPress={() => store.setCurrentExercise(store.currentExerciseIndex - 1)}
              disabled={store.currentExerciseIndex === 0}
              accessibilityRole="button"
              accessibilityState={{ disabled: store.currentExerciseIndex === 0 }}
              style={[styles.navBtn, styles.prevBtn, store.currentExerciseIndex === 0 && styles.navDisabled]}
            >
              <Text variant="display" style={styles.prevText}>← Anterior</Text>
            </PressableScale>

            {isLastExercise ? (
              <Button
                title="Finalizar"
                variant="primary"
                onPress={handleFinish}
                loading={finishing}
                style={styles.navBtn}
              />
            ) : (
              <Button
                title="Próximo →"
                variant="dark"
                onPress={() => store.setCurrentExercise(store.currentExerciseIndex + 1)}
                style={styles.navBtn}
              />
            )}
          </View>
        </ScrollView>
      </View>

      {store.isResting && store.restStartedAt != null ? (
        <RestScreen
          key={store.restStartedAt}
          totalSeconds={store.restSeconds}
          startedAt={store.restStartedAt}
          nextLabel={nextLabel}
          nextImage={nextImage}
          onSkip={() => store.stopRest()}
          onDone={() => store.stopRest()}
        />
      ) : null}

      {/* Último na árvore: o toast de PR fica acima da sessão e do descanso. */}
      <Toast
        title="Novo recorde!"
        message={prMessage}
        visible={!!prMessage}
        onHide={() => setPrMessage(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  loadingWrap: { alignItems: "center" },
  loading: { color: theme.colors.textMuted, marginTop: 100, fontSize: theme.fontSize.lg },
  hero: { position: "absolute", left: 0, right: 0, top: 0, overflow: "hidden", backgroundColor: theme.colors.surface },
  topBar: { position: "absolute", left: 20, right: 20, flexDirection: "row", alignItems: "center", gap: 10 },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.ground,
    alignItems: "center",
    justifyContent: "center",
  },
  titlePill: {
    flex: 1,
    height: 44,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.ground,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  title: { fontSize: 15, fontWeight: "700", color: theme.colors.text },
  tabs: { position: "absolute", left: 0, right: 0 },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.sheet,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    overflow: "hidden",
  },
  sheetContent: { flexGrow: 1, paddingTop: 12, paddingHorizontal: 20, gap: 12 },
  handle: { width: 40, height: 5, borderRadius: theme.radius.pill, backgroundColor: theme.colors.chipText, alignSelf: "center" },
  exerciseHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", gap: 12 },
  exerciseTitles: { flex: 1, minWidth: 0, gap: 2 },
  exerciseName: { fontSize: 24, fontWeight: "700", color: theme.colors.onAccent },
  exerciseMeta: { fontSize: 14, fontWeight: "600", color: theme.colors.sheetInkSoft },
  counter: { fontSize: 15, fontWeight: "700", color: theme.colors.sheetInkSoft },
  counterNo: { fontSize: 22, fontWeight: "700", color: theme.colors.onAccent },
  setsHeader: { flexDirection: "row", gap: SET_GRID.gap, paddingHorizontal: 4 },
  setsHeaderText: { fontSize: 12, fontWeight: "700", color: theme.colors.sheetMuted },
  flexCol: { flex: 1, minWidth: 0 },
  nav: { marginTop: "auto", flexDirection: "row", gap: 10, paddingTop: 12 },
  navBtn: { flex: 1, height: 56 },
  prevBtn: {
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: theme.colors.onAccent,
    alignItems: "center",
    justifyContent: "center",
  },
  navDisabled: { opacity: 0.35 },
  prevText: { fontSize: 15, fontWeight: "700", color: theme.colors.onAccent },
});
