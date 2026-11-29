import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchWorkouts,
  deleteWorkout,
  saveWorkout,
  reorderWorkouts,
  fetchLastFinishedWorkoutId,
} from "../services/workoutService";
import { getNextWorkout } from "../utils/nextWorkout";
import type { Workout } from "../types";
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
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useSaveWorkout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveWorkout,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.workouts }),
  });
}

export function useReorderWorkouts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["reorderWorkouts"],
    mutationFn: reorderWorkouts,
    // Otimista: a lista já aparece na nova ordem; erro restaura o snapshot, e ao fim revalida.
    onMutate: async (ids: string[]) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.workouts });
      const previous = queryClient.getQueryData<Workout[]>(queryKeys.workouts);
      if (previous) {
        const byId = new Map(previous.map((w) => [w.id, w]));
        const ordered = ids
          .map((id) => byId.get(id))
          .filter((w): w is Workout => !!w);
        const rest = previous.filter((w) => !ids.includes(w.id));
        queryClient.setQueryData<Workout[]>(queryKeys.workouts, [
          ...ordered,
          ...rest,
        ]);
      }
      return { previous };
    },
    onError: (_err, _ids, ctx) => {
      if (ctx?.previous)
        queryClient.setQueryData(queryKeys.workouts, ctx.previous);
    },
    // Só o último reorder em voo revalida, para um refetch não sobrescrever a ordem otimista de outro.
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: ["reorderWorkouts"] }) === 1) {
        return queryClient.invalidateQueries({ queryKey: queryKeys.workouts });
      }
    },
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
  const nextIndex = nextWorkout
    ? Math.max(0, workouts.indexOf(nextWorkout))
    : 0;
  return {
    nextWorkout,
    nextIndex,
    isLoading: workoutsQuery.isLoading || lastQuery.isLoading,
  };
}
