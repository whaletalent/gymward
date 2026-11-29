// app/src/app/user/[id].tsx
import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { theme } from "../../theme";
import {
  usePublicProfile,
  useFriends,
  useFriendRequests,
  useSendFriendRequest,
  useAcceptRequest,
  useUserRank,
} from "../../hooks/useSocial";
import { StatBlocks } from "../../components/StatBlocks";
import { Button } from "../../components/ui/Button";
import { BackButton } from "../../components/ui/BackButton";
import { ErrorState } from "../../components/ui/ErrorState";
import { StatusPill } from "../../components/social/PersonRow";
import { riseIn } from "../../components/ui/entering";
import { useAuthStore } from "../../stores/authStore";
import { levelProgress } from "../../utils/xp";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { LevelCard } from "../../components/profile/LevelCard";
import { StreakCard } from "../../components/profile/StreakCard";
import { ProfileAchievements } from "../../components/profile/AchievementsRow";
import { relationshipOf, incomingRequestId } from "../../utils/relationship";
import { alertMutationError } from "../../utils/mutationError";
import { useTranslation } from "react-i18next";

// Perfil público (somente leitura). A avaliação física é privada e não aparece aqui.
export default function UserProfileScreen() {
  const { t } = useTranslation("social");
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = String(id);
  const {
    data: profile,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = usePublicProfile(userId);
  const { data: rank } = useUserRank(userId);
  const { data: friends, isError: friendsError } = useFriends();
  const { data: requests, isError: requestsError } = useFriendRequests();
  const sendReq = useSendFriendRequest();
  const accept = useAcceptRequest();
  const myId = useAuthStore((s) => s.user?.id);

  // Estado da relação vem das queries (amigos + pedidos); invalidadas pelas mutações.
  const relationship = relationshipOf(userId, friends, requests, myId);
  const relationLoaded = relationship === "self" || (!!friends && !!requests);
  // Se as queries de relação falharam, cai no "Adicionar amigo" (o envio é idempotente) em vez de esconder a ação.
  const relationFailed = !relationLoaded && (friendsError || requestsError);
  const handle = profile?.username ? `@${profile.username}` : null;
  const subtitle =
    [handle, rank != null ? t("user.rank", { rank }) : null]
      .filter(Boolean)
      .join(" · ") || null;

  const back = <BackButton fallback="/(tabs)/social" />;

  if (isError && !profile) {
    return (
      <View
        style={[
          styles.container,
          styles.loadingWrap,
          { paddingTop: insets.top + 12 },
        ]}
      >
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.topRow}>{back}</View>
        <ErrorState
          title={t("user.loadError")}
          message={t("checkConnection")}
          onRetry={() => refetch()}
          retrying={isFetching}
          style={styles.loading}
        />
      </View>
    );
  }

  if (isLoading || !profile) {
    return (
      <View
        style={[
          styles.container,
          styles.loadingWrap,
          { paddingTop: insets.top + 12 },
        ]}
      >
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.topRow}>{back}</View>
        <ActivityIndicator
          color={theme.colors.green}
          size="large"
          style={styles.loading}
        />
      </View>
    );
  }

  const handleAdd = () =>
    sendReq.mutate(userId, { onError: alertMutationError });
  const handleAccept = () => {
    const id = incomingRequestId(userId, requests);
    if (id) accept.mutate(id, { onError: alertMutationError });
  };
  const busy = sendReq.isPending || accept.isPending;

  let action: React.ReactNode = null;
  if (relationLoaded || relationFailed) {
    if (relationship === "none") {
      action = (
        <Button
          title={t("actions.addFriend")}
          variant="dark"
          icon="user-plus"
          onPress={handleAdd}
          loading={sendReq.isPending}
          disabled={busy}
          labelStyle={styles.actionLabel}
        />
      );
    } else if (relationship === "incoming") {
      action = (
        <Button
          title={t("actions.accept")}
          variant="dark"
          icon="check"
          onPress={handleAccept}
          loading={accept.isPending}
          disabled={busy}
          labelStyle={styles.actionLabel}
        />
      );
    } else if (relationship === "outgoing") {
      action = <StatusPill label={t("status.pending")} tone="pending" />;
    } else if (relationship === "friends") {
      action = <StatusPill label={t("status.friends")} tone="friends" />;
    }
  }

  const xp = levelProgress(profile.totalXp, profile.levelInfo);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={riseIn(0)} style={styles.topRow}>
          {back}
          <Text
            variant="display"
            accessibilityRole="header"
            style={styles.title}
            numberOfLines={1}
          >
            {handle ?? profile.name}
          </Text>
        </Animated.View>

        <Animated.View entering={riseIn(1)}>
          <ProfileHeader
            tone="blue"
            avatarUrl={profile.avatarUrl}
            name={profile.name}
            subtitle={subtitle}
            action={action}
          />
        </Animated.View>

        <Animated.View entering={riseIn(2)}>
          <LevelCard
            level={xp.level}
            totalXp={profile.totalXp}
            xpInLevel={xp.xpInLevel}
            xpToNext={xp.xpToNext}
          />
        </Animated.View>

        <Animated.View entering={riseIn(3)} style={styles.pair}>
          <StreakCard
            weeks={profile.currentStreakWeeks}
            best={profile.longestStreakWeeks}
            style={styles.half}
          />
          <StatBlocks
            totalWorkouts={profile.totalWorkouts}
            totalVolumeKg={profile.totalVolumeKg}
            uniqueExercises={profile.uniqueExercises}
            totalPrEvents={profile.totalPrEvents}
            style={styles.half}
          />
        </Animated.View>

        <Animated.View entering={riseIn(4)}>
          <ProfileAchievements
            userId={userId}
            onSeeAll={() =>
              router.push({ pathname: "/achievements", params: { userId } })
            }
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { paddingHorizontal: 20, gap: 14 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  loadingWrap: { paddingHorizontal: 20 },
  title: { flex: 1, fontSize: 22, fontWeight: "700", color: theme.colors.text },
  loading: { marginTop: theme.spacing.xl },
  pair: { flexDirection: "row", gap: 10 },
  half: { flex: 1 },
  actionLabel: { fontSize: 16 },
});
