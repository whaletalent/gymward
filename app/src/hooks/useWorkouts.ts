import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchWorkouts, deleteWorkout, saveWorkout, reorderWorkouts, fetchLastFinishedWorkoutId } from "../services/workoutService";
import { getNextWorkout } from "../utils/nextWorkout";
import { queryKeys } from "./queryKeys";

export function useWorkouts() {
  return useQuery({
    queryKey: queryKeys.workouts,
    queryFn: fetchWorkouts,
  });
}

export function useDeleteWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWorkout,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useSaveWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveWorkout,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useReorderWorkouts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: reorderWorkouts,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useNextWorkout() {
  const workoutsQuery = useWorkouts();
  const lastQuery = useQuery({
    queryKey: queryKeys.lastSessionWorkout,
    queryFn: fetchLastFinishedWorkoutId,
  });
  // Rotação é conveniência: erro no histórico degrada para o primeiro treino.
  const workouts = workoutsQuery.data ?? [];
  const nextWorkout = getNextWorkout(workouts, lastQuery.data ?? null);
  // Posição na lista: escolhe a cor/ilustração do card (workoutVisual) igual à lista de treinos.
  const nextIndex = nextWorkout ? Math.max(0, workouts.indexOf(nextWorkout)) : 0;
  return {
    nextWorkout,
    nextIndex,
    isLoading: workoutsQuery.isLoading || lastQuery.isLoading,
  };
}
