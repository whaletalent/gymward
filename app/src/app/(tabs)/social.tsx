// app/src/app/(tabs)/social.tsx
import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { theme } from "../../theme";
import { useMyUsername, useLeaderboard, useFriendRequests } from "../../hooks/useSocial";
import { LeaderboardRow } from "../../components/LeaderboardRow";

type Scope = "global" | "friends";

export default function SocialScreen() {
  const tabSpace = useTabBarSpace();
  const { data: username, isLoading: loadingUsername } = useMyUsername();
  const [scope, setScope] = useState<Scope>("global");
  const { data: board, isLoading } = useLeaderboard(scope);
  const { data: requests } = useFriendRequests();

  const pendingCount = requests?.incoming.length ?? 0;

  if (loadingUsername) {
    return (
      <SafeAreaView edges={["top"]} style={[styles.container, styles.center]}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </SafeAreaView>
    );
  }

  if (!username) {
    return (
      <SafeAreaView edges={["top"]} style={[styles.container, styles.center]}>
        <Text style={styles.gateEmoji}>👋</Text>
        <Text style={styles.gateTitle}>Defina seu @username</Text>
        <Text style={styles.gateText}>
          Você precisa de um username pra usar o Social e ser encontrado por amigos.
        </Text>
        <TouchableOpacity style={styles.gateButton} onPress={() => router.push("/friends/username")}>
          <Text style={styles.gateButtonText}>Escolher username</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Ranking</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => router.push("/friends/search")} style={styles.iconBtn}>
            <Ionicons name="search" size={22} color={theme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/friends/requests")} style={styles.iconBtn}>
            <Ionicons name="people" size={22} color={theme.colors.text} />
            {pendingCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{pendingCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.toggle}>
        {(["global", "friends"] as Scope[]).map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.toggleBtn, scope === s && styles.toggleBtnActive]}
            onPress={() => setScope(s)}
          >
            <Text style={[styles.toggleText, scope === s && styles.toggleTextActive]}>
              {s === "global" ? "Global" : "Amigos"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={[styles.list, { paddingBottom: tabSpace }]}>
        {isLoading ? (
          <ActivityIndicator color={theme.colors.primary} size="large" style={{ marginTop: theme.spacing.xl }} />
        ) : board && board.entries.length > 0 ? (
          board.entries.map((e) => (
            <LeaderboardRow key={e.userId} entry={e} onPress={() => router.push({ pathname: "/user/[id]", params: { id: e.userId } })} />
          ))
        ) : (
          <Text style={styles.empty}>
            {scope === "friends" ? "Adicione amigos pra ver o ranking deles." : "Nenhum usuário ainda."}
          </Text>
        )}
      </ScrollView>

      {board?.me && (
        <View style={styles.meFooter}>
          <Text style={styles.meText}>
            Sua posição: #{board.me.rank} · Lv {board.me.level} · {board.me.totalXp} XP
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { alignItems: "center", justifyContent: "center", padding: theme.spacing.lg },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.sm,
  },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, fontFamily: theme.fonts.title },
  headerActions: { flexDirection: "row", gap: theme.spacing.md },
  iconBtn: { padding: 6 },
  badge: {
    position: "absolute", top: -2, right: -4, backgroundColor: theme.colors.accent,
    borderRadius: 9, minWidth: 18, height: 18, alignItems: "center", justifyContent: "center", paddingHorizontal: 4,
  },
  badgeText: { color: theme.colors.text, fontSize: 11, fontWeight: theme.fontWeight.bold },
  toggle: {
    flexDirection: "row", marginHorizontal: theme.spacing.lg, marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: 4,
  },
  toggleBtn: { flex: 1, paddingVertical: 8, alignItems: "center", borderRadius: theme.borderRadius.sm },
  toggleBtnActive: { backgroundColor: theme.colors.primary },
  toggleText: { color: theme.colors.textSecondary, fontWeight: theme.fontWeight.bold },
  toggleTextActive: { color: theme.colors.onAccent },
  list: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.xl },
  empty: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.xl, fontSize: theme.fontSize.md },
  meFooter: {
    backgroundColor: theme.colors.card, padding: theme.spacing.md,
    borderTopWidth: 1, borderTopColor: theme.colors.surfaceLight,
  },
  meText: { color: theme.colors.text, fontWeight: theme.fontWeight.bold, textAlign: "center" },
  gateEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  gateTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  gateText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md, textAlign: "center", marginBottom: theme.spacing.lg },
  gateButton: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, paddingVertical: 14, paddingHorizontal: 24 },
  gateButtonText: { color: theme.colors.onAccent, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold },
});
