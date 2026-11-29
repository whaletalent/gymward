import { useQuery } from "@tanstack/react-query";
import { fetchExercises, fetchExercise } from "../services/exerciseService";

export function useExercises(filters?: {
  muscleGroup?: string;
  equipment?: string;
  search?: string;
}) {
  return useQuery({
    queryKey: ["exercises", filters],
    queryFn: () => fetchExercises(filters),
  });
}

export function useExercise(id: string) {
  return useQuery({
    queryKey: ["exercise", id],
    queryFn: () => fetchExercise(id),
    enabled: !!id,
  });
}
