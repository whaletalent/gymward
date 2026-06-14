// app/src/hooks/useAvatar.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pickAndUploadAvatar } from "../services/avatarService";
import { useAuthStore } from "../stores/authStore";
import { queryKeys } from "./queryKeys";

export function useUploadAvatar() {
  const qc = useQueryClient();
  const setAvatarUrl = useAuthStore((s) => s.setAvatarUrl);
  return useMutation({
    mutationFn: pickAndUploadAvatar,
    onSuccess: (url) => {
      if (!url) return; // cancelado
      setAvatarUrl(url);
      qc.invalidateQueries({ queryKey: queryKeys.leaderboard });
      qc.invalidateQueries({ queryKey: queryKeys.friends });
      qc.invalidateQueries({ queryKey: queryKeys.friendRequests });
      qc.invalidateQueries({ queryKey: queryKeys.userSearch });
      qc.invalidateQueries({ queryKey: queryKeys.publicProfile });
    },
  });
}
