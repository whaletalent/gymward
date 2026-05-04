import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchWorkouts, createWorkout, deleteWorkout } from "../services/workoutService";
import { queryKeys } from "./queryKeys";

export function useWorkouts() {
  return useQuery({
    queryKey: queryKeys.workouts,
    queryFn: fetchWorkouts,
  });
}

export function useCreateWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createWorkout,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useDeleteWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteWorkout,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}
