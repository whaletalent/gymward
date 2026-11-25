// app/src/app/user/[id].tsx
import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { Stack, useLocalSearchParams } from "expo-router";
import { theme } from "../../theme";
import { usePublicProfile, useFriends, useSendFriendRequest } from "../../hooks/useSocial";
import { StatBlocks } from "../../components/StatBlocks";
import { AchievementGrid } from "../../components/AchievementGrid";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { Avatar } from "../../components/Avatar";

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = String(id);
  const { data: profile, isLoading } = usePublicProfile(userId);
  const { data: friends } = useFriends();
  const sendReq = useSendFriendRequest();
  const myId = useAuthStore((s) => s.user?.id);
  const isSelf = myId === userId;

  const isFriend = friends?.some((f) => f.id === userId) ?? false;

  if (isLoading || !profile) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={{ title: "Perfil" }} />
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: profile.username ? `@${profile.username}` : profile.name }} />

      <View style={styles.avatarWrap}>
        <Avatar uri={profile.avatarUrl} name={profile.name} size={96} />
      </View>

      <Text style={styles.name}>{profile.name}</Text>
      {profile.username ? <Text style={styles.username}>@{profile.username}</Text> : null}

      {!isFriend && !isSelf && (
        <View style={styles.addBtn}>
          <Button
            title={sendReq.isSuccess ? "Pedido enviado" : "Adicionar amigo"}
            onPress={() => sendReq.mutate(userId)}
            loading={sendReq.isPending}
            disabled={sendReq.isSuccess}
          />
        </View>
      )}

      <StatBlocks
        totalXp={profile.totalXp}
        levelInfo={profile.levelInfo}
        currentStreakWeeks={profile.currentStreakWeeks}
        longestStreakWeeks={profile.longestStreakWeeks}
        totalWorkouts={profile.totalWorkouts}
        totalVolumeKg={profile.totalVolumeKg}
        uniqueExercises={profile.uniqueExercises}
        totalPrEvents={profile.totalPrEvents}
      />

      <View style={styles.achievements}>
        <AchievementGrid userId={userId} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { alignItems: "center", justifyContent: "center" },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  name: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, fontFamily: theme.fonts.title },
  username: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  addBtn: { marginVertical: theme.spacing.lg },
  achievements: { marginTop: theme.spacing.lg },
  avatarWrap: { alignItems: "center", marginBottom: theme.spacing.md },
});
