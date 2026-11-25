import React from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { useUserStats, useWeekProgress } from "../hooks/useUserStats";
import { levelProgress } from "../utils/xp";

export function XPBar() {
  const { data: stats, isLoading } = useUserStats();
  const { data: weekProgress } = useWeekProgress();

  if (isLoading || !stats) {
    return (
      <View style={[styles.container, { alignItems: "center" }]}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  const { level, xpInLevel, xpToNext, progress } = levelProgress(stats.totalXp, stats.levelInfo);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.level}>Level {level}</Text>
        {stats.currentStreakWeeks > 0 && (
          <Text style={styles.streak}>🔥 {stats.currentStreakWeeks} {stats.currentStreakWeeks === 1 ? "semana" : "semanas"}</Text>
        )}
      </View>

      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.xpText}>{xpInLevel} / {xpToNext} XP</Text>

      <Text style={styles.weekText}>
        Esta semana: {weekProgress ?? 0}/3 treinos
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  level: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.extrabold,
    color: theme.colors.primary,
  },
  streak: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.streak,
  },
  barTrack: {
    height: 8,
    backgroundColor: theme.colors.xpBarBg,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: theme.spacing.xs,
  },
  barFill: {
    height: 8,
    backgroundColor: theme.colors.xpBar,
    borderRadius: 4,
  },
  xpText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
    textAlign: "right",
    marginBottom: theme.spacing.sm,
  },
  weekText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
  },
});
