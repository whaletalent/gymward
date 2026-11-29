// app/src/app/(tabs)/social.tsx
import React, { useState } from "react";
import { View, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { router } from "expo-router";
import { theme } from "../../theme";
import {
  useMyUsername,
  useLeaderboard,
  useFriendRequests,
} from "../../hooks/useSocial";
import { LeaderboardRow } from "../../components/LeaderboardRow";
import { Podium } from "../../components/social/Podium";
import {
  MyRankBar,
  MY_RANK_BAR_HEIGHT,
} from "../../components/social/MyRankBar";
import { SegmentedControl } from "../../components/ui/SegmentedControl";
import { PressableScale } from "../../components/ui/PressableScale";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { ErrorState } from "../../components/ui/ErrorState";
import { LeaderboardEntry } from "../../types";
import { useTranslation } from "react-i18next";

type Scope = "global" | "friends";
const SCOPES: Scope[] = ["global", "friends"];

const openProfile = (id: string) =>
  router.push({ pathname: "/user/[id]", params: { id } });

export default function SocialScreen() {
  const { t } = useTranslation("social");
  const tabSpace = useTabBarSpace();
  const { data: username, isLoading: loadingUsername } = useMyUsername();
  const [scope, setScope] = useState<Scope>("global");
  const {
    data: board,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useLeaderboard(scope);
  const { data: requests } = useFriendRequests();

  const pendingCount = requests?.incoming.length ?? 0;

  if (loadingUsername) {
    return (
      <SafeAreaView edges={["top"]} style={[styles.container, styles.center]}>
        <ActivityIndicator color={theme.colors.green} size="large" />
      </SafeAreaView>
    );
  }

  if (!username) {
    return (
      <SafeAreaView edges={["top"]} style={[styles.container, styles.center]}>
        <Text style={styles.gateEmoji}>👋</Text>
        <Text variant="display" style={styles.gateTitle}>
          {t("tab.gate.title")}
        </Text>
        <Text style={styles.gateText}>{t("tab.gate.text")}</Text>
        <Button
          title={t("tab.gate.cta")}
          size="lg"
          onPress={() => router.push("/friends/username")}
        />
      </SafeAreaView>
    );
  }

  const entries = board?.entries ?? [];
  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);
  // Só mostra a barra quando o usuário está ranqueado e fora da lista visível
  const showMe = !!board?.me && !entries.some((e) => e.isMe);
  const barBottom = tabSpace + 8;
  const listBottom = showMe ? barBottom + MY_RANK_BAR_HEIGHT + 12 : tabSpace;

  const friendsHint = t("tab.friendsHint");
  const emptyText = scope === "friends" ? friendsHint : t("tab.empty");
  // Só você no ranking de amigos: o pódio aparece, mas ainda vale o convite pra adicionar amigos
  const showFriendsHint = scope === "friends" && entries.length === 1;

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <View style={styles.header}>
        <Text variant="display" style={styles.title}>
          {t("tab.title")}
        </Text>
        <PressableScale
          style={styles.iconBtn}
          onPress={() => router.push("/friends/search")}
          accessibilityRole="button"
          accessibilityLabel={t("tab.searchFriends")}
        >
          <Icon name="search" size={20} color={theme.colors.text} />
        </PressableScale>
        <PressableScale
          style={styles.iconBtn}
          onPress={() => router.push("/friends/requests")}
          accessibilityRole="button"
          accessibilityLabel={
            pendingCount > 0
              ? t("tab.requestsPending", { count: pendingCount })
              : t("tab.requests")
          }
        >
          <Icon name="users" size={20} color={theme.colors.text} />
          {pendingCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingCount}</Text>
            </View>
          )}
        </PressableScale>
      </View>

      <View style={styles.segWrap}>
        <SegmentedControl
          options={[t("tab.scopeGlobal"), t("tab.scopeFriends")]}
          value={SCOPES.indexOf(scope)}
          onChange={(i) => setScope(SCOPES[i])}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator
          color={theme.colors.green}
          size="large"
          style={{ marginTop: theme.spacing.xl }}
        />
      ) : isError && !board ? (
        <ErrorState
          title={t("tab.loadError")}
          message={t("checkConnection")}
          onRetry={() => refetch()}
          retrying={isFetching}
          style={{ marginTop: theme.spacing.xl }}
        />
      ) : (
        <FlatList<LeaderboardEntry>
          data={rest}
          keyExtractor={(e) => e.userId}
          renderItem={({ item }) => (
            <LeaderboardRow
              entry={item}
              onPress={() => openProfile(item.userId)}
            />
          )}
          ListHeaderComponent={
            top3.length > 0 ? (
              <Podium entries={top3} onPress={openProfile} />
            ) : null
          }
          ListEmptyComponent={
            entries.length === 0 ? (
              <Text style={styles.empty}>{emptyText}</Text>
            ) : null
          }
          ListFooterComponent={
            showFriendsHint ? (
              <Text style={styles.empty}>{friendsHint}</Text>
            ) : null
          }
          contentContainerStyle={[styles.list, { paddingBottom: listBottom }]}
          showsVerticalScrollIndicator={false}
        />
      )}

      {showMe && board?.me ? (
        <MyRankBar
          rank={board.me.rank}
          level={board.me.level}
          xp={board.me.totalXp}
          bottom={barBottom}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  center: {
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: theme.spacing.md,
    paddingBottom: 14,
  },
  title: { flex: 1, fontSize: 28, fontWeight: "700", color: theme.colors.text },
  iconBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: theme.colors.coral,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: theme.colors.onAccent, fontSize: 12, fontWeight: "800" },
  segWrap: { paddingHorizontal: 20, marginBottom: 14 },
  list: { paddingHorizontal: 20 },
  empty: {
    color: theme.colors.textMuted,
    textAlign: "center",
    marginTop: theme.spacing.xl,
    fontSize: theme.fontSize.md,
  },
  gateEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  gateTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  gateText: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.md,
    textAlign: "center",
    marginBottom: theme.spacing.lg,
  },
});
