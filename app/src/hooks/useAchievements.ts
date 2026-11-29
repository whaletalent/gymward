import { useQuery } from "@tanstack/react-query";
import {
  fetchAchievementsCatalog,
  fetchUnlockedAchievementIds,
} from "../services/userStatsService";
import { queryKeys } from "./queryKeys";

export function useAchievementsCatalog() {
  return useQuery({
    queryKey: queryKeys.achievementsCatalog,
    queryFn: fetchAchievementsCatalog,
    staleTime: 1000 * 60 * 60,
  });
}

export function useUnlockedAchievementIds(userId?: string) {
  return useQuery({
    queryKey: [...queryKeys.unlockedAchievements, userId ?? "me"],
    queryFn: () => fetchUnlockedAchievementIds(userId),
  });
}
