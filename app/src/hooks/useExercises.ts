import { useQuery } from "@tanstack/react-query";
import { fetchExercises } from "../services/exerciseService";

export function useExercises(filters?: { muscleGroup?: string; equipment?: string; search?: string }) {
  return useQuery({
    queryKey: ["exercises", filters],
    queryFn: () => fetchExercises(filters),
  });
}
