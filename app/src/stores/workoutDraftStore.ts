import { create } from "zustand";
import { Exercise, Workout } from "../types";

export interface EditorItem {
  key: string; // = exercise.id (dedupe por exercício)
  exercise: Exercise;
  targetSets: number;
  targetReps: number;
  restSeconds: number;
  targetWeight: number | null;
  durationMinutes: number | null;
}

interface WorkoutDraftState {
  id: string | null;
  name: string;
  items: EditorItem[];
  startNew: () => void;
  loadFromWorkout: (w: Workout) => void;
  setName: (name: string) => void;
  addExercises: (exercises: Exercise[]) => void;
  updateItem: (key: string, patch: Partial<EditorItem>) => void;
  removeItem: (key: string) => void;
  setItems: (items: EditorItem[]) => void;
  clear: () => void;
}

const isCardio = (e: Exercise) => e.category === "Cardio";

export const useWorkoutDraft = create<WorkoutDraftState>((set) => ({
  id: null,
  name: "",
  items: [],
  startNew: () => set({ id: null, name: "", items: [] }),
  loadFromWorkout: (w) =>
    set({
      id: w.id,
      name: w.name,
      items: w.exercises.map((we) => ({
        key: we.exerciseId,
        exercise: we.exercise,
        targetSets: we.targetSets,
        targetReps: we.targetReps,
        restSeconds: we.restSeconds,
        targetWeight: we.targetWeight,
        durationMinutes: we.durationMinutes,
      })),
    }),
  setName: (name) => set({ name }),
  addExercises: (exercises) =>
    set((state) => {
      const existing = new Set(state.items.map((i) => i.key));
      const fresh = exercises
        .filter((e) => !existing.has(e.id))
        .map((e) => ({
          key: e.id,
          exercise: e,
          targetSets: 3,
          targetReps: 12,
          restSeconds: 90,
          targetWeight: null,
          durationMinutes: isCardio(e) ? 10 : null,
        }));
      return { items: [...state.items, ...fresh] };
    }),
  updateItem: (key, patch) =>
    set((state) => ({
      items: state.items.map((i) => (i.key === key ? { ...i, ...patch } : i)),
    })),
  removeItem: (key) =>
    set((state) => ({ items: state.items.filter((i) => i.key !== key) })),
  setItems: (items) => set({ items }),
  clear: () => set({ id: null, name: "", items: [] }),
}));
