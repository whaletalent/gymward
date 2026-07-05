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
  return {
    nextWorkout: getNextWorkout(workoutsQuery.data ?? [], lastQuery.data ?? null),
    isLoading: workoutsQuery.isLoading || lastQuery.isLoading,
  };
}
