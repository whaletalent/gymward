// app/src/hooks/useSocial.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import {
  fetchMyUsername,
  isUsernameAvailable,
  setUsername,
  listFriends,
  listFriendRequests,
  searchUsers,
  fetchPublicProfile,
  fetchUserRank,
  fetchLeaderboard,
  sendFriendRequest,
  acceptRequest,
  removeFriendship,
  unfriend,
} from "../services/socialService";

// As mutações sociais aguardam o refetch das listas (isPending cobre o refetch). Com o retry padrão
// das queries (3, backoff 1+2+4 s) um refetch que falha prende o botão em pending por ~7 s.
// Queries sociais tentam de novo só 1 vez e mutações nunca, então a falha aparece rápido.
const QUERY_RETRY = 1;
const MUTATION_RETRY = 0;

export function useMyUsername() {
  return useQuery({
    queryKey: queryKeys.myUsername,
    queryFn: fetchMyUsername,
    retry: QUERY_RETRY,
  });
}

export function useLeaderboard(scope: "global" | "friends") {
  return useQuery({
    queryKey: [...queryKeys.leaderboard, scope],
    queryFn: () => fetchLeaderboard(scope, 50, 0),
    retry: QUERY_RETRY,
  });
}

export function useFriends() {
  return useQuery({
    queryKey: queryKeys.friends,
    queryFn: listFriends,
    retry: QUERY_RETRY,
  });
}

export function useFriendRequests() {
  return useQuery({
    queryKey: queryKeys.friendRequests,
    queryFn: listFriendRequests,
    retry: QUERY_RETRY,
  });
}

export function useUserSearch(query: string) {
  return useQuery({
    queryKey: [...queryKeys.userSearch, query],
    queryFn: () => searchUsers(query, 20, 0),
    retry: QUERY_RETRY,
    enabled: query.trim().length > 0,
  });
}

export function usePublicProfile(userId: string) {
  return useQuery({
    queryKey: [...queryKeys.publicProfile, userId],
    queryFn: () => fetchPublicProfile(userId),
    enabled: !!userId,
  });
}

export function useUserRank(userId: string) {
  return useQuery({
    queryKey: [...queryKeys.userRank, userId],
    queryFn: () => fetchUserRank(userId),
    enabled: !!userId,
  });
}

function useSocialInvalidation() {
  const qc = useQueryClient();
  // Returns the Promise so a mutation's onSuccess can await it: isPending then spans the refetch,
  // keeping buttons disabled until the lists reflect the change.
  return () =>
    Promise.all([
      qc.invalidateQueries({ queryKey: queryKeys.friends }),
      qc.invalidateQueries({ queryKey: queryKeys.friendRequests }),
      qc.invalidateQueries({ queryKey: queryKeys.leaderboard }),
      qc.invalidateQueries({ queryKey: queryKeys.userSearch }),
    ]);
}

export function useSetUsername() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: setUsername,
    retry: MUTATION_RETRY,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.myUsername }),
  });
}

export function useSendFriendRequest() {
  const invalidate = useSocialInvalidation();
  return useMutation({
    mutationFn: sendFriendRequest,
    retry: MUTATION_RETRY,
    onSuccess: invalidate,
  });
}

export function useAcceptRequest() {
  const invalidate = useSocialInvalidation();
  return useMutation({
    mutationFn: acceptRequest,
    retry: MUTATION_RETRY,
    onSuccess: invalidate,
  });
}

export function useRemoveFriendship() {
  const invalidate = useSocialInvalidation();
  return useMutation({
    mutationFn: removeFriendship,
    retry: MUTATION_RETRY,
    onSuccess: invalidate,
  });
}

export function useUnfriend() {
  const invalidate = useSocialInvalidation();
  return useMutation({
    mutationFn: unfriend,
    retry: MUTATION_RETRY,
    onSuccess: invalidate,
  });
}

export { isUsernameAvailable };
