import { useQuery } from "@tanstack/react-query";
import {
  fetchUserStats,
  fetchWeekProgress,
} from "../services/userStatsService";
import { queryKeys } from "./queryKeys";

export function useUserStats() {
  return useQuery({
    queryKey: queryKeys.userStats,
    queryFn: fetchUserStats,
  });
}

export function useWeekProgress() {
  return useQuery({
    queryKey: queryKeys.weekProgress,
    queryFn: fetchWeekProgress,
  });
}
