import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { router } from "expo-router";
import { useUserStats } from "../../hooks/useUserStats";
import { AchievementGrid } from "../../components/AchievementGrid";

function xpForLevelStart(level: number): number {
  if (level <= 1) return 0;
  return Math.floor(100 * Math.pow(level - 1, 1.7));
}

function computeLevel(xp: number): number {
  if (xp <= 0) return 1;
  return Math.floor(Math.pow(xp / 100, 1 / 1.7)) + 1;
}

export default function ProfileScreen() {
  const { user, profile, logout } = useAuthStore();
  const { data: stats } = useUserStats();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  const level = stats ? computeLevel(stats.totalXp) : 1;
  const xpInLevel = stats ? stats.totalXp - xpForLevelStart(level) : 0;
  const xpToNext = stats ? xpForLevelStart(level + 1) - xpForLevelStart(level) : 100;
  const progress = xpToNext > 0 ? Math.min(1, xpInLevel / xpToNext) : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.name}>{profile?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        {/* Level Block */}
        <View style={styles.block}>
          <View style={styles.blockHeader}>
            <Text style={styles.blockTitle}>Level {level}</Text>
            <Text style={styles.blockSubtle}>{stats?.totalXp ?? 0} XP totais</Text>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.barText}>
            {xpInLevel} / {xpToNext} XP — faltam {xpToNext - xpInLevel} pro level {level + 1}
          </Text>
        </View>

        {/* Streak Block */}
        <View style={styles.block}>
          <Text style={styles.blockTitle}>
            🔥 {stats?.currentStreakWeeks ?? 0} {(stats?.currentStreakWeeks ?? 0) === 1 ? "semana" : "semanas"} de streak
          </Text>
          {(stats?.longestStreakWeeks ?? 0) > 0 && (
            <Text style={styles.blockSubtle}>Recorde: {stats?.longestStreakWeeks} semanas</Text>
          )}
        </View>

        {/* Stats Block (mini) */}
        <View style={styles.block}>
          <View style={styles.statsRow}>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{stats?.totalWorkouts ?? 0}</Text>
              <Text style={styles.miniStatLabel}>treinos</Text>
            </View>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{Math.round(Number(stats?.totalVolumeKg ?? 0))}</Text>
              <Text style={styles.miniStatLabel}>kg total</Text>
            </View>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{stats?.uniqueExercises ?? 0}</Text>
              <Text style={styles.miniStatLabel}>exercícios</Text>
            </View>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{stats?.totalPrEvents ?? 0}</Text>
              <Text style={styles.miniStatLabel}>PRs</Text>
            </View>
          </View>
        </View>

        {/* Achievements Grid */}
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

  block: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  blockHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm },
  blockTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary },
  blockSubtle: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted },

  barTrack: { height: 10, backgroundColor: theme.colors.xpBarBg, borderRadius: 5, overflow: "hidden", marginBottom: theme.spacing.xs },
  barFill: { height: 10, backgroundColor: theme.colors.xpBar },
  barText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },

  statsRow: { flexDirection: "row", justifyContent: "space-around" },
  miniStat: { alignItems: "center" },
  miniStatValue: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text },
  miniStatLabel: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, marginTop: 2 },

  achievementsSection: { marginTop: theme.spacing.lg, marginBottom: theme.spacing.xl },

  logoutContainer: { paddingTop: theme.spacing.lg },
});
