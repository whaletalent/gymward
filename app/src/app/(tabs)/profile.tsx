// app/src/app/(tabs)/profile.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { router } from "expo-router";
import { useUserStats } from "../../hooks/useUserStats";
import { AchievementGrid } from "../../components/AchievementGrid";
import { StatBlocks } from "../../components/StatBlocks";

export default function ProfileScreen() {
  const { user, profile, logout } = useAuthStore();
  const { data: stats } = useUserStats();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.name}>{profile?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <StatBlocks
          totalXp={stats?.totalXp ?? 0}
          currentStreakWeeks={stats?.currentStreakWeeks ?? 0}
          longestStreakWeeks={stats?.longestStreakWeeks ?? 0}
          totalWorkouts={stats?.totalWorkouts ?? 0}
          totalVolumeKg={Number(stats?.totalVolumeKg ?? 0)}
          uniqueExercises={stats?.uniqueExercises ?? 0}
          totalPrEvents={stats?.totalPrEvents ?? 0}
        />

        <View style={styles.achievementsSection}>
          <AchievementGrid />
        </View>

        <View style={styles.logoutContainer}>
          <Button title="Sair" onPress={handleLogout} variant="ghost" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.lg },
  name: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  email: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs, marginBottom: theme.spacing.lg },
  achievementsSection: { marginTop: theme.spacing.lg, marginBottom: theme.spacing.xl },
  logoutContainer: { paddingTop: theme.spacing.lg },
});
