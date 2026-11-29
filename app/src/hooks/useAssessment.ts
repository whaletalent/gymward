import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAssessment, saveAssessment } from "../services/assessmentService";
import { queryKeys } from "./queryKeys";
import { Assessment } from "../types";

export function useAssessment() {
  return useQuery({
    queryKey: queryKeys.assessment,
    queryFn: fetchAssessment,
  });
}

export function useSaveAssessment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: saveAssessment,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.assessment });
    },
  });
}

export function isAssessmentComplete(
  a: Assessment | null | undefined,
): boolean {
  return !!a?.completedAt;
}
