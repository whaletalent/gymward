import { create } from "zustand";
import { WorkoutExercise } from "../types";
import { startSession, recordSet, finishSession } from "../services/workoutService";

interface ActiveSet {
  exerciseId: string;
  setNumber: number;
  type: "Normal" | "Aquecimento" | "Drop" | "Falha";
  targetReps: number;
  targetWeight: number;
  actualReps: number | null;
  actualWeight: number | null;
  completed: boolean;
  rpe: number | null;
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

  startSession: (workoutId: string, workoutName: string, exercises: WorkoutExercise[]) => Promise<void>;
  initializeSets: (exercises: WorkoutExercise[]) => void;
  updateSet: (exerciseId: string, setNumber: number, data: Partial<ActiveSet>) => void;
  completeSet: (exerciseId: string, setNumber: number) => Promise<void>;
  setCurrentExercise: (index: number) => void;
  startRest: (seconds: number) => void;
  stopRest: () => void;
  finishSession: () => Promise<{ durationSec: number; setsCompleted: number; totalVolume: number }>;
  reset: () => void;
}

export const useActiveWorkoutStore = create<ActiveWorkoutState>((set, get) => ({
  sessionId: null,
  workoutName: "",
  exercises: [],
  sets: [],
  currentExerciseIndex: 0,
  startedAt: null,
  isResting: false,
  restSeconds: 0,

  startSession: async (workoutId, workoutName, exercises) => {
    const session = await startSession(workoutId);
    set({ sessionId: session.id, workoutName, exercises, startedAt: new Date() });
    get().initializeSets(exercises);
  },

  initializeSets: (exercises) => {
    const sets: ActiveSet[] = [];
    for (const we of exercises) {
      for (let i = 1; i <= we.targetSets; i++) {
        sets.push({
          exerciseId: we.exerciseId,
          setNumber: i,
          type: "Normal",
          targetReps: we.targetReps,
          targetWeight: 0,
          actualReps: null,
          actualWeight: null,
          completed: false,
          rpe: null,
        });
      }
    }
    set({ sets });
  },

  updateSet: (exerciseId, setNumber, data) => {
    set((state) => ({
      sets: state.sets.map((s) =>
        s.exerciseId === exerciseId && s.setNumber === setNumber ? { ...s, ...data } : s
      ),
    }));
  },

  completeSet: async (exerciseId, setNumber) => {
    const state = get();
    const setData = state.sets.find(
      (s) => s.exerciseId === exerciseId && s.setNumber === setNumber
    );
    if (!setData || !state.sessionId) return;

    await recordSet(state.sessionId, {
      exerciseId,
      setNumber,
      type: setData.type,
      targetReps: setData.targetReps,
      targetWeight: setData.targetWeight,
      actualReps: setData.actualReps,
      actualWeight: setData.actualWeight,
      completed: true,
      rpe: setData.rpe,
    });

    get().updateSet(exerciseId, setNumber, { completed: true });
  },

  setCurrentExercise: (index) => set({ currentExerciseIndex: index }),

  startRest: (seconds) => set({ isResting: true, restSeconds: seconds }),
  stopRest: () => set({ isResting: false, restSeconds: 0 }),

  finishSession: async () => {
    const state = get();
    if (!state.sessionId) throw new Error("No active session");

    await finishSession(state.sessionId);

    const completedSets = state.sets.filter((s) => s.completed);
    const totalVolume = completedSets.reduce(
      (sum, s) => sum + (s.actualWeight || 0) * (s.actualReps || 0),
      0
    );
    const durationSec = state.startedAt
      ? Math.floor((Date.now() - state.startedAt.getTime()) / 1000)
      : 0;

    return { durationSec, setsCompleted: completedSets.length, totalVolume };
  },

  reset: () =>
    set({
      sessionId: null, workoutName: "", exercises: [], sets: [],
      currentExerciseIndex: 0, startedAt: null, isResting: false, restSeconds: 0,
    }),
}));
