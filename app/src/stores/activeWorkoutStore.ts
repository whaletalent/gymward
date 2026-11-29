import { create } from "zustand";
import { WorkoutExercise, FinishSessionResult } from "../types";
import {
  startSession,
  recordSet,
  deleteSet,
  finishSession,
  fetchExerciseBests,
} from "../services/workoutService";

interface ActiveSet {
  exerciseId: string;
  setNumber: number;
  type: "Normal" | "Aquecimento" | "Drop" | "Falha";
  targetReps: number;
  targetWeight: number;
  targetDurationMin: number | null;
  actualReps: number | null;
  actualWeight: number | null;
  actualDurationMin: number | null;
  completed: boolean;
  rpe: number | null;
  /** id da linha em session_sets gravada pelo ✓ (null enquanto pendente). */
  rowId: string | null;
  /** O que o usuário digitou antes do ✓ (null = vazio) — restaurado ao desfazer. */
  typed: {
    reps: number | null;
    weight: number | null;
    durationMin: number | null;
  } | null;
}

interface ActiveWorkoutState {
  sessionId: string | null;
  workoutName: string;
  exercises: WorkoutExercise[];
  sets: ActiveSet[];
  currentExerciseIndex: number;
  startedAt: Date | null;
  isResting: boolean;
  restSeconds: number;
  // Date.now() de quando o descanso começou — a contagem deriva daqui (não drifta em background).
  restStartedAt: number | null;
  // Exercício da série que disparou o descanso — o "A seguir" parte dele, não do exercício exibido.
  restExerciseId: string | null;
  exerciseBests: Map<string, number>;
  sessionBests: Map<string, number>;
  bestsLoaded: boolean;

  // isCancelled: a tela que pediu a sessão saiu durante o await — não escreve no store
  // (a linha criada no banco fica, como antes; uma sessão mais nova pode já estar no store).
  startSession: (
    workoutId: string,
    workoutName: string,
    exercises: WorkoutExercise[],
    isCancelled?: () => boolean,
  ) => Promise<string>; // id da sessão criada no banco (escrita no store ou não)
  initializeSets: (exercises: WorkoutExercise[]) => void;
  updateSet: (
    exerciseId: string,
    setNumber: number,
    data: Partial<ActiveSet>,
  ) => void;
  completeSet: (exerciseId: string, setNumber: number) => Promise<void>;
  uncompleteSet: (exerciseId: string, setNumber: number) => Promise<void>;
  setCurrentExercise: (index: number) => void;
  startRest: (seconds: number, exerciseId?: string) => void;
  stopRest: () => void;
  finishSession: () => Promise<FinishSessionResult>;
  reset: () => void;
  registerPotentialPR: (exerciseId: string, volume: number) => boolean;
}

// Cada startSession pega um token; só o mais recente escreve no store. Uma partida antiga que
// termina depois (rede lenta) não apaga a sessão mais nova. reset() não mexe no token: o cleanup
// de uma tela que sai pode rodar depois do mount da próxima e não pode cancelar a partida dela.
let startToken = 0;

export const useActiveWorkoutStore = create<ActiveWorkoutState>((set, get) => ({
  sessionId: null,
  workoutName: "",
  exercises: [],
  sets: [],
  currentExerciseIndex: 0,
  startedAt: null,
  isResting: false,
  restSeconds: 0,
  restStartedAt: null,
  restExerciseId: null,
  exerciseBests: new Map(),
  sessionBests: new Map(),
  bestsLoaded: false,

  startSession: async (workoutId, workoutName, exercises, isCancelled) => {
    const token = ++startToken;
    const session = await startSession(workoutId);
    let exerciseBests = new Map<string, number>();
    let bestsLoaded = false;
    try {
      exerciseBests = await fetchExerciseBests();
      bestsLoaded = true;
    } catch {
      // bests são só pro toast de PR; se falhar, segue sem PR toast
    }
    if (isCancelled?.() || token !== startToken) return session.id;
    // Sessão nova começa limpa: nada de índice/descanso/séries herdados da anterior.
    set({
      sessionId: session.id,
      workoutName,
      exercises,
      startedAt: new Date(),
      exerciseBests,
      sessionBests: new Map(),
      bestsLoaded,
      currentExerciseIndex: 0,
      isResting: false,
      restSeconds: 0,
      restStartedAt: null,
      restExerciseId: null,
      sets: [],
    });
    get().initializeSets(exercises);
    return session.id;
  },

  initializeSets: (exercises) => {
    const sets: ActiveSet[] = [];
    for (const we of exercises) {
      if (we.exercise.category === "Cardio") {
        // Cardio = 1 "set" único de duração. O editor salva targetSets/Reps
        // default (3x12) invisíveis na UI — a sessão os ignora.
        sets.push({
          exerciseId: we.exerciseId,
          setNumber: 1,
          type: "Normal",
          targetReps: 0,
          targetWeight: 0,
          targetDurationMin: we.durationMinutes ?? 10,
          actualReps: null,
          actualWeight: null,
          actualDurationMin: null,
          completed: false,
          rpe: null,
          rowId: null,
          typed: null,
        });
        continue;
      }
      for (let i = 1; i <= we.targetSets; i++) {
        sets.push({
          exerciseId: we.exerciseId,
          setNumber: i,
          type: "Normal",
          targetReps: we.targetReps,
          targetWeight: we.targetWeight ?? 0,
          targetDurationMin: null,
          actualReps: null,
          actualWeight: null,
          actualDurationMin: null,
          completed: false,
          rpe: null,
          rowId: null,
          typed: null,
        });
      }
    }
    set({ sets });
  },

  updateSet: (exerciseId, setNumber, data) => {
    set((state) => ({
      sets: state.sets.map((s) =>
        s.exerciseId === exerciseId && s.setNumber === setNumber
          ? { ...s, ...data }
          : s,
      ),
    }));
  },

  completeSet: async (exerciseId, setNumber) => {
    const state = get();
    const setData = state.sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber,
    );
    if (!setData || !state.sessionId) return;

    const isCardio = setData.targetDurationMin != null;

    // "✓ aceita o alvo": campos vazios (null) assumem os valores do plano.
    // Peso sem alvo cai em 0 (peso-corporal) — volume 0 nunca gera PR
    // (guarda volume > 0 em registerPotentialPR).
    const actualReps = isCardio
      ? null
      : (setData.actualReps ?? setData.targetReps);
    const actualWeight = isCardio
      ? null
      : (setData.actualWeight ?? setData.targetWeight);
    const actualDurationMin = isCardio
      ? (setData.actualDurationMin ?? setData.targetDurationMin)
      : null;

    const sessionId = state.sessionId;
    let rowId: string;
    try {
      const row = await recordSet(sessionId, {
        exerciseId,
        setNumber,
        type: setData.type,
        targetReps: isCardio ? null : setData.targetReps,
        targetWeight: isCardio ? null : setData.targetWeight,
        actualReps,
        actualWeight,
        actualDurationMin,
        completed: true,
        rpe: setData.rpe,
      });
      rowId = row.id;
    } catch (e) {
      // Falhou ao gravar: a série segue pendente (com o que foi digitado) — a tela avisa.
      // Escrita tardia: só toca o store se ainda é a mesma sessão.
      if (get().sessionId === sessionId) {
        get().updateSet(exerciseId, setNumber, {
          completed: false,
          rowId: null,
        });
      }
      throw e;
    }

    if (get().sessionId !== sessionId) return;
    get().updateSet(exerciseId, setNumber, {
      completed: true,
      rowId,
      typed: {
        reps: setData.actualReps,
        weight: setData.actualWeight,
        durationMin: setData.actualDurationMin,
      },
      actualReps,
      actualWeight,
      actualDurationMin,
    });
  },

  uncompleteSet: async (exerciseId, setNumber) => {
    const { sessionId } = get();
    const setData = get().sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber,
    );
    if (!sessionId || !setData || !setData.completed || !setData.rowId) return;

    await deleteSet(setData.rowId);
    // Escrita tardia: a tela saiu/outra sessão começou durante o await — não mexe no store.
    if (get().sessionId !== sessionId) return;

    // Volta a pendente com o que o usuário tinha digitado (vazio = placeholder do alvo de novo).
    get().updateSet(exerciseId, setNumber, {
      completed: false,
      rowId: null,
      typed: null,
      actualReps: setData.typed?.reps ?? null,
      actualWeight: setData.typed?.weight ?? null,
      actualDurationMin: setData.typed?.durationMin ?? null,
    });

    // Recorde da sessão recalculado só com as séries concluídas que sobraram. A base histórica
    // (exerciseBests, de get_exercise_bests no início da sessão) não inclui esta sessão.
    const state = get();
    let best = 0;
    for (const s of state.sets) {
      if (
        s.exerciseId === exerciseId &&
        s.completed &&
        s.actualWeight &&
        s.actualReps
      ) {
        best = Math.max(best, s.actualWeight * s.actualReps);
      }
    }
    const sessionBests = new Map(state.sessionBests);
    if (best > 0) sessionBests.set(exerciseId, best);
    else sessionBests.delete(exerciseId);
    set({ sessionBests });
  },

  registerPotentialPR: (exerciseId, volume) => {
    const state = get();
    if (!state.bestsLoaded) return false;
    const prevBest = Math.max(
      state.exerciseBests.get(exerciseId) ?? 0,
      state.sessionBests.get(exerciseId) ?? 0,
    );
    if (volume > prevBest && volume > 0) {
      const sessionBests = new Map(state.sessionBests);
      sessionBests.set(exerciseId, volume);
      set({ sessionBests });
      return true;
    }
    return false;
  },

  setCurrentExercise: (index) => set({ currentExerciseIndex: index }),

  startRest: (seconds, exerciseId) =>
    set({
      isResting: true,
      restSeconds: seconds,
      restStartedAt: Date.now(),
      restExerciseId: exerciseId ?? null,
    }),
  stopRest: () =>
    set({
      isResting: false,
      restSeconds: 0,
      restStartedAt: null,
      restExerciseId: null,
    }),

  finishSession: async () => {
    const state = get();
    if (!state.sessionId) throw new Error("No active session");

    const result = await finishSession(state.sessionId);
    return result;
  },

  reset: () =>
    set({
      sessionId: null,
      workoutName: "",
      exercises: [],
      sets: [],
      currentExerciseIndex: 0,
      startedAt: null,
      isResting: false,
      restSeconds: 0,
      restStartedAt: null,
      restExerciseId: null,
      exerciseBests: new Map(),
      sessionBests: new Map(),
      bestsLoaded: false,
    }),
}));
