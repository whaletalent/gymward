import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Keyboard,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Stack,
  useLocalSearchParams,
  useNavigation,
  router,
} from "expo-router";
import {
  usePreventRemove,
  type NavigationAction,
} from "@react-navigation/native";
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
import {
  energyProfile,
  sessionKcal,
  type SessionKcalItem,
} from "../../utils/metrics";
import { formatWeight } from "../../utils/weightInput";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";

// Navega primeiro; o store é zerado no unmount da tela (cleanup do efeito de montagem),
// para a tela não piscar vazia/"Carregando" durante a animação de saída.
function exitSession() {
  if (router.canGoBack()) router.back();
  else router.replace("/(tabs)/home");
}

function confirmExit(onExit: () => void) {
  Alert.alert(i18n.t("session:exit.title"), i18n.t("session:exit.message"), [
    { text: i18n.t("session:exit.stay"), style: "cancel" },
    {
      text: i18n.t("session:exit.leave"),
      style: "destructive",
      onPress: onExit,
    },
  ]);
}

type KcalSet = SessionKcalItem;

// Retrato do resumo tirado ao finalizar — o resumo não depende do store (que é zerado na saída).
interface FinishedSnapshot {
  result: FinishSessionResult;
  workoutName: string;
  kcalSets: KcalSet[];
}

export default function SessionScreen() {
  const { t } = useTranslation(["session", "common"]);
  const { workoutId } = useLocalSearchParams<{ workoutId: string }>();
  const store = useActiveWorkoutStore();
  const queryClient = useQueryClient();
  const [finished, setFinished] = useState<FinishedSnapshot | null>(null);
  const [finishing, setFinishing] = useState(false);
  // Synchronous guard: `finishing` is state, so a fast double tap sends two RPCs before it re-renders.
  const finishingRef = useRef(false);
  // Toast de topo: recorde ou falha ao salvar/desfazer uma série.
  // `id` novo a cada toast: o tempo de exibição é chaveado nele (não no layout nem na mensagem).
  const [toast, setToastState] = useState<{
    id: number;
    title: string;
    message: string;
    tone: "success" | "error";
  } | null>(null);
  const toastSeq = useRef(0);
  const setToast = (
    next: { title: string; message: string; tone: "success" | "error" } | null,
  ) => setToastState(next ? { ...next, id: ++toastSeq.current } : null);
  const { data: assessment } = useAssessment();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // Séries com gravação em andamento — evita duplo ✓ (recordSet/descanso em dobro) e ✓/desfazer cruzados.
  const pending = useRef(new Set<string>());
  // Contagem em state só pra re-renderizar o botão Finalizar enquanto há gravação de série pendente.
  const [pendingCount, setPendingCount] = useState(0);
  const markPending = (key: string) => {
    pending.current.add(key);
    setPendingCount(pending.current.size);
  };
  const clearPending = (key: string) => {
    pending.current.delete(key);
    setPendingCount(pending.current.size);
  };
  useEffect(() => {
    if (!workoutId) return;
    // Zera qualquer resto de uma sessão anterior antes de carregar esta.
    useActiveWorkoutStore.getState().reset();
    let cancelled = false;
    let ownedSessionId: string | null = null;
    fetchWorkout(workoutId)
      .then(async (w) => {
        if (cancelled) return;
        // Se a tela saiu durante o await, startSession não escreve no store (não sobrescreve
        // uma sessão mais nova aberta nesse meio-tempo).
        const createdId = await useActiveWorkoutStore
          .getState()
          .startSession(w.id, w.name, w.exercises, () => cancelled);
        if (cancelled) {
          // Seguro: se a sessão desta chamada chegou ao store mesmo assim, não a deixa pendurada.
          if (useActiveWorkoutStore.getState().sessionId === createdId) {
            useActiveWorkoutStore.getState().reset();
          }
          return;
        }
        ownedSessionId = createdId;
      })
      .catch(() => {
        if (cancelled) return;
        Alert.alert(
          i18n.t("session:errors.loadTitle"),
          i18n.t("session:errors.checkConnection"),
        );
        exitSession();
      });
    return () => {
      cancelled = true;
      // Só zera se o store ainda é desta tela (uma sessão nova pode já ter começado).
      const s = useActiveWorkoutStore.getState();
      if (s.sessionId === null || s.sessionId === ownedSessionId) s.reset();
    };
  }, [workoutId]);

  const currentExercise = store.exercises[store.currentExerciseIndex];
  const exerciseSets = store.sets.filter(
    (s) => s.exerciseId === currentExercise?.exerciseId,
  );
  const isCardio = currentExercise?.exercise.category === "Cardio";
  const isLastExercise =
    store.currentExerciseIndex >= store.exercises.length - 1;

  const navigation = useNavigation();
  // Saída confirmada: "x" = botão X; senão, a ação de navegação do gesto/voltar a refazer.
  // É estado (não ref): o usePreventRemove só deixa sair depois de renderizar com guard desligado.
  const [exitAction, setExitAction] = useState<NavigationAction | "x" | null>(
    null,
  );
  // Pergunta antes de sair só com sessão carregada, sem resumo na tela e sem saída já confirmada.
  const guardActive =
    !!store.sessionId && !!currentExercise && !finished && exitAction === null;

  // Voltar do Android / swipe do iOS: mesma confirmação do X. O provider propaga o
  // preventNativeDismiss à rota pai (`workout`), então o swipe nativo é cancelado e cai aqui.
  usePreventRemove(guardActive, ({ data }) =>
    confirmExit(() => setExitAction(data.action)),
  );

  useEffect(() => {
    if (exitAction === null) return;
    if (exitAction === "x") exitSession();
    else navigation.dispatch(exitAction);
  }, [exitAction, navigation]);

  const handleConfirmExit = () => confirmExit(() => setExitAction("x"));

  const handleCompleteSet = async (exerciseId: string, setNumber: number) => {
    const key = `${exerciseId}-${setNumber}`;
    if (pending.current.has(key)) return;
    markPending(key);
    Keyboard.dismiss();
    try {
      await store.completeSet(exerciseId, setNumber);
    } catch {
      // A série voltou a pendente no store; sem descanso e sem PR.
      setToast({
        title: t("errors.saveSet"),
        message: t("errors.checkConnection"),
        tone: "error",
      });
      return;
    } finally {
      clearPending(key);
    }

    // Lê o estado DEPOIS do completeSet: os fallbacks "✓ aceita o alvo" já foram aplicados.
    const after = useActiveWorkoutStore.getState();
    const we = store.exercises.find((e) => e.exerciseId === exerciseId);
    // Sem descanso depois da última série pendente do treino — a próxima ação é Finalizar.
    // Descanso 0 s = sem tela de descanso.
    if (we && we.restSeconds > 0 && after.sets.some((s) => !s.completed))
      store.startRest(we.restSeconds, exerciseId);

    const done = after.sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber,
    );
    if (done?.actualWeight && done?.actualReps) {
      const vol = done.actualWeight * done.actualReps;
      if (store.registerPotentialPR(exerciseId, vol)) {
        const name = we?.exercise.name ?? t("pr.fallbackName");
        setToast({
          title: t("pr.title"),
          message: t("pr.message", {
            name,
            weight: formatWeight(done.actualWeight),
            reps: done.actualReps,
          }),
          tone: "success",
        });
      }
    }
  };

  // Desfazer: apaga a linha gravada e reabre a série. Não mexe no descanso.
  const handleUndoSet = async (exerciseId: string, setNumber: number) => {
    const key = `${exerciseId}-${setNumber}`;
    if (pending.current.has(key)) return;
    markPending(key);
    try {
      await store.uncompleteSet(exerciseId, setNumber);
    } catch {
      setToast({
        title: t("errors.undoSet"),
        message: t("errors.checkConnection"),
        tone: "error",
      });
    } finally {
      clearPending(key);
    }
  };

  const invalidateAfterFinish = () => {
    for (const queryKey of [
      queryKeys.userStats,
      queryKeys.unlockedAchievements,
      queryKeys.weekProgress,
      queryKeys.workouts,
      queryKeys.lastSessionWorkout,
      // XP and rank show on the Social tab and profiles, which stay mounted.
      queryKeys.leaderboard,
      queryKeys.userRank,
      queryKeys.publicProfile,
    ])
      queryClient.invalidateQueries({ queryKey });
  };

  const handleFinish = async () => {
    if (pending.current.size > 0 || finishingRef.current) return;
    finishingRef.current = true;
    setFinishing(true);
    try {
      const result = await store.finishSession();
      invalidateAfterFinish();
      const snap = useActiveWorkoutStore.getState();
      setFinished({
        result,
        workoutName: snap.workoutName,
        kcalSets: snap.sets
          .filter((s) => s.completed)
          .map((s) => {
            const we = snap.exercises.find(
              (e) => e.exerciseId === s.exerciseId,
            );
            return {
              met: we?.exercise.met,
              secondsPerRep: we?.exercise.secondsPerRep,
              name: we?.exercise.name,
              muscleGroup: we?.exercise.muscleGroup,
              category: we?.exercise.category ?? "",
              equipment: we?.exercise.equipment ?? "",
              actualReps: s.actualReps,
              actualWeight: s.actualWeight,
              actualDurationMin: s.actualDurationMin,
            };
          }),
      });
      syncStreakReminder().catch(() => {});
    } catch (e) {
      // A retry after a timeout whose finish did commit: the server refuses a second finish
      // (55000). The XP is already counted, so leave instead of offering a retry that cannot work.
      if ((e as { code?: string } | null)?.code === "55000") {
        invalidateAfterFinish();
        router.replace("/(tabs)/home");
        return;
      }
      Alert.alert(t("errors.finishTitle"), t("errors.finishMessage"), [
        { text: t("common:actions.retry"), onPress: handleFinish },
        { text: t("common:actions.cancel"), style: "cancel" },
      ]);
    } finally {
      finishingRef.current = false;
      setFinishing(false);
    }
  };

  // Navega primeiro; o reset vem no unmount (o resumo usa o retrato, não o store).
  const handleDone = () => {
    router.replace("/(tabs)/home");
  };

  if (finished) {
    const profile = energyProfile(assessment);
    const kcalEstimate = profile
      ? sessionKcal(finished.kcalSets, finished.result.durationSec, profile)
      : null;
    return (
      <WorkoutSummary
        workoutName={finished.workoutName}
        result={finished.result}
        kcalEstimate={kcalEstimate}
        onDone={handleDone}
      />
    );
  }

  if (!currentExercise) {
    return (
      <View
        style={[
          styles.container,
          styles.loadingWrap,
          { paddingTop: insets.top },
        ]}
      >
        <Stack.Screen options={{ headerShown: false }} />
        <View style={[styles.topBar, { top: insets.top + 8 }]}>
          <PressableScale
            onPress={exitSession}
            accessibilityRole="button"
            accessibilityLabel={t("exit.a11y")}
            style={styles.closeBtn}
          >
            <Icon
              name="close"
              size={18}
              strokeWidth={2.4}
              color={theme.colors.text}
            />
          </PressableScale>
        </View>
        <Text style={styles.loading}>{t("loading")}</Text>
      </View>
    );
  }

  // Primeira série pendente do exercício = linha "atual" da prancha.
  const currentSetIdx = exerciseSets.findIndex((s) => !s.completed);
  const setNo = currentSetIdx === -1 ? exerciseSets.length : currentSetIdx + 1;

  // Card "A seguir" do descanso: parte do exercício da série que acabou de ser concluída (não do exibido —
  // o usuário pode trocar de aba durante o descanso). Próxima série pendente dele, senão o próximo exercício pendente.
  let nextLabel: string | null = null;
  let nextImage: { imageUrl: string | null; muscleGroup: string } | null = null;
  if (store.isResting) {
    const restIdx = store.exercises.findIndex(
      (e) => e.exerciseId === store.restExerciseId,
    );
    const baseIdx = restIdx === -1 ? store.currentExerciseIndex : restIdx;
    const baseExercise = store.exercises[baseIdx];
    const nextSet = store.sets.find(
      (s) => s.exerciseId === baseExercise.exerciseId && !s.completed,
    );
    if (nextSet) {
      const w = nextSet.actualWeight ?? nextSet.targetWeight;
      const r = nextSet.actualReps ?? nextSet.targetReps;
      nextLabel =
        w > 0
          ? t("rest.nextSetWeight", {
              number: nextSet.setNumber,
              weight: formatWeight(w),
              reps: r,
            })
          : t("rest.nextSetReps", { number: nextSet.setNumber, count: r });
      nextImage = {
        imageUrl: baseExercise.exercise.imageUrl,
        muscleGroup: baseExercise.exercise.muscleGroup,
      };
    } else {
      const n = store.exercises.length;
      for (let k = 1; k < n; k++) {
        const we = store.exercises[(baseIdx + k) % n];
        if (
          store.sets.some((s) => s.exerciseId === we.exerciseId && !s.completed)
        ) {
          nextLabel = we.exercise.name;
          nextImage = {
            imageUrl: we.exercise.imageUrl,
            muscleGroup: we.exercise.muscleGroup,
          };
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
        <View
          style={{
            position: "absolute",
            top: -16,
            left: (width - imgSize) / 2,
          }}
        >
          <AnimatedExerciseImage
            imageUrl={currentExercise.exercise.imageUrl}
            size={imgSize}
          />
        </View>
      </View>

      <View style={[styles.topBar, { top: insets.top + 8 }]}>
        <PressableScale
          onPress={handleConfirmExit}
          accessibilityRole="button"
          accessibilityLabel={t("exit.a11y")}
          style={styles.closeBtn}
        >
          <Icon
            name="close"
            size={18}
            strokeWidth={2.4}
            color={theme.colors.text}
          />
        </PressableScale>
        <View style={styles.titlePill}>
          <Text variant="display" style={styles.title} numberOfLines={1}>
            {store.workoutName}
          </Text>
        </View>
      </View>
      <View style={[styles.tabs, { top: insets.top + 64 }]}>
        <ExerciseTabs
          items={store.exercises.map((we) => ({
            key: we.id,
            label: we.exercise.name,
          }))}
          activeIndex={store.currentExerciseIndex}
          onSelect={(i) => store.setCurrentExercise(i)}
        />
      </View>

      <View style={[styles.sheet, { top: sheetTop }]}>
        <ScrollView
          contentContainerStyle={[
            styles.sheetContent,
            { paddingBottom: insets.bottom + 28 },
          ]}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.handle} />

          <View style={styles.exerciseHeader}>
            <View style={styles.exerciseTitles}>
              <Text
                variant="display"
                accessibilityRole="header"
                style={styles.exerciseName}
              >
                {currentExercise.exercise.name}
              </Text>
              <Text style={styles.exerciseMeta}>
                {isCardio
                  ? t("meta.cardio", {
                      minutes: currentExercise.durationMinutes ?? 10,
                      rest: currentExercise.restSeconds,
                    })
                  : currentExercise.targetWeight
                    ? t("meta.strengthWeight", {
                        sets: currentExercise.targetSets,
                        reps: currentExercise.targetReps,
                        weight: formatWeight(currentExercise.targetWeight),
                        rest: currentExercise.restSeconds,
                      })
                    : t("meta.strength", {
                        sets: currentExercise.targetSets,
                        reps: currentExercise.targetReps,
                        rest: currentExercise.restSeconds,
                      })}
              </Text>
            </View>
            {!isCardio && exerciseSets.length > 0 ? (
              <Text variant="display" tabular style={styles.counter}>
                {t("counter")}{" "}
                <Text variant="display" tabular style={styles.counterNo}>
                  {setNo}
                </Text>
                /{exerciseSets.length}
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
                  store.updateSet(currentExercise.exerciseId, 1, {
                    actualDurationMin: m,
                  })
                }
                onComplete={() =>
                  handleCompleteSet(currentExercise.exerciseId, 1)
                }
                onUndo={() => handleUndoSet(currentExercise.exerciseId, 1)}
              />
            )
          ) : (
            <>
              <View style={styles.setsHeader}>
                <Text
                  style={[styles.setsHeaderText, { width: SET_GRID.label }]}
                >
                  {t("columns.set")}
                </Text>
                <Text style={[styles.setsHeaderText, styles.flexCol]}>
                  {t("columns.weight")}
                </Text>
                <View style={{ width: SET_GRID.times }} />
                <Text style={[styles.setsHeaderText, styles.flexCol]}>
                  {t("columns.reps")}
                </Text>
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
                  onChangeWeight={(w) =>
                    store.updateSet(s.exerciseId, s.setNumber, {
                      actualWeight: w,
                    })
                  }
                  onChangeReps={(r) =>
                    store.updateSet(s.exerciseId, s.setNumber, {
                      actualReps: r,
                    })
                  }
                  onComplete={() =>
                    handleCompleteSet(s.exerciseId, s.setNumber)
                  }
                  onUndo={() => handleUndoSet(s.exerciseId, s.setNumber)}
                />
              ))}
            </>
          )}

          <View style={styles.nav}>
            <PressableScale
              onPress={() =>
                store.setCurrentExercise(store.currentExerciseIndex - 1)
              }
              disabled={store.currentExerciseIndex === 0}
              accessibilityRole="button"
              accessibilityState={{
                disabled: store.currentExerciseIndex === 0,
              }}
              style={[
                styles.navBtn,
                styles.prevBtn,
                store.currentExerciseIndex === 0 && styles.navDisabled,
              ]}
            >
              <Text variant="display" style={styles.prevText}>
                {t("nav.previous")}
              </Text>
            </PressableScale>

            {isLastExercise ? (
              <Button
                title={t("nav.finish")}
                variant="primary"
                onPress={handleFinish}
                loading={finishing}
                disabled={pendingCount > 0}
                style={styles.navBtn}
              />
            ) : (
              <Button
                title={t("nav.next")}
                variant="dark"
                onPress={() =>
                  store.setCurrentExercise(store.currentExerciseIndex + 1)
                }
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

      {/* Último na árvore: o toast fica acima da sessão e do descanso. */}
      <Toast
        id={toast?.id}
        title={toast?.title}
        tone={toast?.tone}
        message={toast?.message ?? null}
        visible={!!toast}
        onHide={() => setToast(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  loadingWrap: { alignItems: "center" },
  loading: {
    color: theme.colors.textMuted,
    marginTop: 100,
    fontSize: theme.fontSize.lg,
  },
  hero: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
  },
  topBar: {
    position: "absolute",
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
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
  handle: {
    width: 40,
    height: 5,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.chipText,
    alignSelf: "center",
  },
  exerciseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
  },
  exerciseTitles: { flex: 1, minWidth: 0, gap: 2 },
  exerciseName: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  exerciseMeta: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.sheetInkSoft,
  },
  counter: {
    fontSize: 15,
    fontWeight: "700",
    color: theme.colors.sheetInkSoft,
  },
  counterNo: { fontSize: 22, fontWeight: "700", color: theme.colors.onAccent },
  setsHeader: { flexDirection: "row", gap: SET_GRID.gap, paddingHorizontal: 4 },
  setsHeaderText: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.sheetMuted,
  },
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
