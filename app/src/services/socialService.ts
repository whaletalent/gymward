// app/src/services/socialService.ts
import { supabase } from "./supabase";
import i18n from "../i18n";
import { AppError } from "../utils/appError";
import {
  PublicProfile,
  Friendship,
  FriendRequests,
  SearchResult,
  FriendshipStatus,
  LeaderboardResult,
  LeaderboardEntry,
} from "../types";

interface PublicProfileRow {
  id: string;
  username: string | null;
  name: string;
  total_xp: number;
  current_streak_weeks: number;
  longest_streak_weeks: number;
  total_workouts: number;
  total_volume_kg: number;
  unique_exercises: number;
  total_pr_events: number;
  last_workout_at: string | null;
  avatar_url: string | null;
  level: number;
  level_xp_start: number;
  level_xp_next: number;
}

interface FriendshipRow {
  id: string;
  requester_id: string;
  addressee_id: string;
  status: "pending" | "accepted";
  created_at: string;
}

const PUBLIC_PROFILE_COLS =
  "id, username, name, total_xp, current_streak_weeks, longest_streak_weeks, total_workouts, total_volume_kg, unique_exercises, total_pr_events, last_workout_at, avatar_url, level, level_xp_start, level_xp_next";

function mapPublicProfile(r: PublicProfileRow): PublicProfile {
  return {
    id: r.id,
    username: r.username,
    name: r.name,
    totalXp: r.total_xp,
    levelInfo: {
      level: r.level,
      levelXpStart: r.level_xp_start,
      levelXpNext: r.level_xp_next,
    },
    currentStreakWeeks: r.current_streak_weeks,
    longestStreakWeeks: r.longest_streak_weeks,
    totalWorkouts: r.total_workouts,
    totalVolumeKg: Number(r.total_volume_kg),
    uniqueExercises: r.unique_exercises,
    totalPrEvents: r.total_pr_events,
    lastWorkoutAt: r.last_workout_at,
    avatarUrl: r.avatar_url,
  };
}

function mapFriendship(r: FriendshipRow): Friendship {
  return {
    id: r.id,
    requesterId: r.requester_id,
    addresseeId: r.addressee_id,
    status: r.status,
    createdAt: r.created_at,
  };
}

async function requireUserId(): Promise<string> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new AppError(i18n.t("common:errors.notAuthenticated"));
  return user.id;
}

// ===== Username =====

export async function fetchMyUsername(): Promise<string | null> {
  const userId = await requireUserId();
  const { data, error } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", userId)
    .single();
  if (error) throw error;
  return (data as { username: string | null }).username;
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_username_available", {
    p_username: username,
  });
  if (error) throw error;
  return data as boolean;
}

export async function setUsername(username: string): Promise<void> {
  const userId = await requireUserId();
  const { error } = await supabase
    .from("profiles")
    .update({ username: username.toLowerCase() })
    .eq("id", userId);
  if (error) {
    if (error.code === "23505")
      throw new AppError(i18n.t("social:errors.usernameTaken"));
    if (error.code === "23514")
      throw new AppError(i18n.t("social:errors.usernameInvalid"));
    throw error;
  }
}

// ===== Friendships (raw) =====

export async function listFriendships(): Promise<Friendship[]> {
  const { data, error } = await supabase
    .from("friendships")
    .select("id, requester_id, addressee_id, status, created_at");
  if (error) throw error;
  return (data as FriendshipRow[]).map(mapFriendship);
}

function statusFor(f: Friendship | undefined, me: string): FriendshipStatus {
  if (!f) return "none";
  if (f.status === "accepted") return "friends";
  return f.requesterId === me ? "outgoing" : "incoming";
}

// ===== Friends list (perfis dos amigos aceitos) =====

export async function listFriends(): Promise<PublicProfile[]> {
  const me = await requireUserId();
  const friendships = await listFriendships();
  const friendIds = friendships
    .filter((f) => f.status === "accepted")
    .map((f) => (f.requesterId === me ? f.addresseeId : f.requesterId));
  if (friendIds.length === 0) return [];

  const { data, error } = await supabase
    .from("public_profiles")
    .select(PUBLIC_PROFILE_COLS)
    .in("id", friendIds);
  if (error) throw error;
  return (data as PublicProfileRow[]).map(mapPublicProfile);
}

// ===== Pending requests (incoming/outgoing) =====

export async function listFriendRequests(): Promise<FriendRequests> {
  const me = await requireUserId();
  const friendships = (await listFriendships()).filter(
    (f) => f.status === "pending",
  );

  // Mais recentes primeiro (a tela destaca o primeiro recebido)
  const incomingF = friendships
    .filter((f) => f.addresseeId === me)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const outgoingF = friendships.filter((f) => f.requesterId === me);
  const otherIds = [
    ...incomingF.map((f) => f.requesterId),
    ...outgoingF.map((f) => f.addresseeId),
  ];
  if (otherIds.length === 0) return { incoming: [], outgoing: [] };

  const { data, error } = await supabase
    .from("public_profiles")
    .select(PUBLIC_PROFILE_COLS)
    .in("id", otherIds);
  if (error) throw error;
  const byId = new Map(
    (data as PublicProfileRow[]).map((r) => [r.id, mapPublicProfile(r)]),
  );

  return {
    incoming: incomingF
      .filter((f) => byId.has(f.requesterId))
      .map((f) => ({ friendshipId: f.id, user: byId.get(f.requesterId)! })),
    outgoing: outgoingF
      .filter((f) => byId.has(f.addresseeId))
      .map((f) => ({ friendshipId: f.id, user: byId.get(f.addresseeId)! })),
  };
}

// ===== Search (paginado) com status derivado das friendships =====

export async function searchUsers(
  query: string,
  limit: number,
  offset: number,
): Promise<SearchResult[]> {
  const me = await requireUserId();
  const q = query.trim();
  if (q.length === 0) return [];
  // Remove caracteres que quebram/injetam a expressão de filtro do PostgREST (.or)
  const safe = q.replace(/[(),]/g, "");
  if (safe.length === 0) return [];

  const { data, error } = await supabase
    .from("public_profiles")
    .select("id, username, name, total_xp, avatar_url, level")
    .or(`name.ilike.%${safe}%,username.ilike.%${safe}%`)
    .neq("id", me)
    .order("total_xp", { ascending: false })
    .range(offset, offset + limit - 1);
  if (error) throw error;

  const friendships = await listFriendships();
  const byOther = new Map<string, Friendship>();
  for (const f of friendships) {
    const other = f.requesterId === me ? f.addresseeId : f.requesterId;
    byOther.set(other, f);
  }

  return (
    data as Pick<
      PublicProfileRow,
      "id" | "username" | "name" | "total_xp" | "avatar_url" | "level"
    >[]
  ).map((r) => ({
    id: r.id,
    username: r.username,
    name: r.name,
    totalXp: r.total_xp,
    level: r.level,
    status: statusFor(byOther.get(r.id), me),
    avatarUrl: r.avatar_url,
  }));
}

export async function findByUsername(
  username: string,
): Promise<PublicProfile | null> {
  const { data, error } = await supabase
    .from("public_profiles")
    .select(PUBLIC_PROFILE_COLS)
    .eq("username", username.toLowerCase())
    .maybeSingle();
  if (error) throw error;
  return data ? mapPublicProfile(data as PublicProfileRow) : null;
}

// ===== Mutations =====

export async function sendFriendRequest(addresseeId: string): Promise<void> {
  const me = await requireUserId();
  if (me === addresseeId)
    throw new AppError(i18n.t("social:errors.cannotAddSelf"));

  const existing = (await listFriendships()).find(
    (f) =>
      (f.requesterId === addresseeId && f.addresseeId === me) ||
      (f.requesterId === me && f.addresseeId === addresseeId),
  );
  if (existing) {
    if (existing.status === "accepted") return;
    if (existing.requesterId === addresseeId) {
      await acceptRequest(existing.id);
      return;
    }
    return;
  }

  const { error } = await supabase
    .from("friendships")
    .insert({ requester_id: me, addressee_id: addresseeId, status: "pending" });
  if (error && error.code !== "23505") throw error;
}

export async function acceptRequest(friendshipId: string): Promise<void> {
  const { error } = await supabase
    .from("friendships")
    .update({ status: "accepted", responded_at: new Date().toISOString() })
    .eq("id", friendshipId);
  if (error) throw error;
}

export async function removeFriendship(friendshipId: string): Promise<void> {
  const { error } = await supabase
    .from("friendships")
    .delete()
    .eq("id", friendshipId);
  if (error) throw error;
}

export async function unfriend(otherUserId: string): Promise<void> {
  const me = await requireUserId();
  const f = (await listFriendships()).find(
    (x) =>
      (x.requesterId === me && x.addresseeId === otherUserId) ||
      (x.requesterId === otherUserId && x.addresseeId === me),
  );
  if (f) await removeFriendship(f.id);
}

// ===== Public profile =====

export async function fetchPublicProfile(
  userId: string,
): Promise<PublicProfile> {
  const { data, error } = await supabase
    .from("public_profiles")
    .select(PUBLIC_PROFILE_COLS)
    .eq("id", userId)
    .single();
  if (error) throw error;
  return mapPublicProfile(data as PublicProfileRow);
}

// ===== Rank global de um usuário (null quando sem user_stats) =====

export async function fetchUserRank(userId: string): Promise<number | null> {
  const { data, error } = await supabase.rpc("get_user_rank", {
    p_user: userId,
  });
  if (error) throw error;
  return (data as number | null) ?? null;
}

// ===== Leaderboard =====

export async function fetchLeaderboard(
  scope: "global" | "friends",
  limit: number,
  offset: number,
): Promise<LeaderboardResult> {
  const { data, error } = await supabase.rpc("get_leaderboard", {
    p_scope: scope,
    p_limit: limit,
    p_offset: offset,
  });
  if (error) throw error;

  const r = data as {
    entries: Array<{
      rank: number;
      user_id: string;
      username: string | null;
      name: string;
      avatar_url: string | null;
      level: number;
      total_xp: number;
      is_me: boolean;
    }>;
    total_count: number;
    me: { rank: number; total_xp: number; level: number } | null;
  };

  const entries: LeaderboardEntry[] = r.entries.map((e) => ({
    rank: e.rank,
    userId: e.user_id,
    username: e.username,
    name: e.name,
    level: e.level,
    totalXp: e.total_xp,
    isMe: e.is_me,
    avatarUrl: e.avatar_url,
  }));

  return {
    entries,
    totalCount: r.total_count,
    me: r.me
      ? { rank: r.me.rank, totalXp: r.me.total_xp, level: r.me.level }
      : null,
  };
}
