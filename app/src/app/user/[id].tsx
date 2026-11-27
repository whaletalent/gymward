// app/src/app/user/[id].tsx
import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { theme } from "../../theme";
import { usePublicProfile, useFriends, useSendFriendRequest } from "../../hooks/useSocial";
import { StatBlocks } from "../../components/StatBlocks";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { riseIn } from "../../components/ui/entering";
import { useAuthStore } from "../../stores/authStore";
import { levelProgress } from "../../utils/xp";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { LevelCard } from "../../components/profile/LevelCard";
import { StreakCard } from "../../components/profile/StreakCard";
import { ProfileAchievements } from "../../components/profile/AchievementsRow";

// Perfil público (somente leitura). A avaliação física é privada e não aparece aqui.
export default function UserProfileScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = String(id);
  const { data: profile, isLoading } = usePublicProfile(userId);
  const { data: friends } = useFriends();
  const sendReq = useSendFriendRequest();
  const myId = useAuthStore((s) => s.user?.id);
  const isSelf = myId === userId;

  const isFriend = friends?.some((f) => f.id === userId) ?? false;
  const handle = profile?.username ? `@${profile.username}` : null;

  const back = (
    <PressableScale
      style={styles.back}
      onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)/social"))}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
    >
      <Icon name="chevron-left" size={20} color={theme.colors.text} strokeWidth={2} />
    </PressableScale>
  );

  if (isLoading || !profile) {
    return (
      <View style={[styles.container, styles.loadingWrap, { paddingTop: insets.top + 12 }]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.topRow}>{back}</View>
        <ActivityIndicator color={theme.colors.primary} size="large" style={styles.loading} />
      </View>
    );
  }

  const xp = levelProgress(profile.totalXp, profile.levelInfo);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={riseIn(0)} style={styles.topRow}>
          {back}
          <Text variant="display" accessibilityRole="header" style={styles.title} numberOfLines={1}>
            {handle ?? profile.name}
          </Text>
        </Animated.View>

        <Animated.View entering={riseIn(1)}>
          <ProfileHeader
            tone="blue"
            avatarUrl={profile.avatarUrl}
            name={profile.name}
            subtitle={handle}
            action={
              !isFriend && !isSelf ? (
                <Button
                  title={sendReq.isSuccess ? "Pedido enviado" : "Adicionar amigo"}
                  variant="dark"
                  icon={sendReq.isSuccess ? "check" : "user-plus"}
                  onPress={() => sendReq.mutate(userId)}
                  loading={sendReq.isPending}
                  disabled={sendReq.isSuccess}
                  labelStyle={styles.actionLabel}
                />
              ) : null
            }
          />
        </Animated.View>

        <Animated.View entering={riseIn(2)}>
          <LevelCard level={xp.level} totalXp={profile.totalXp} xpInLevel={xp.xpInLevel} xpToNext={xp.xpToNext} />
        </Animated.View>

        <Animated.View entering={riseIn(3)} style={styles.pair}>
          <StreakCard weeks={profile.currentStreakWeeks} best={profile.longestStreakWeeks} style={styles.half} />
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
            onSeeAll={() => router.push({ pathname: "/achievements", params: { userId } })}
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { paddingHorizontal: 20, gap: 14 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  loadingWrap: { paddingHorizontal: 20 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { flex: 1, fontSize: 22, fontWeight: "700", color: theme.colors.text },
  loading: { marginTop: theme.spacing.xl },
  pair: { flexDirection: "row", gap: 10 },
  half: { flex: 1 },
  actionLabel: { fontSize: 16 },
});
