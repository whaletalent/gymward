// app/src/components/StatBlocks.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { levelProgress } from "../utils/xp";
import type { LevelInfo } from "../types";

interface StatBlocksProps {
  totalXp: number;
  levelInfo: LevelInfo;
  currentStreakWeeks: number;
  longestStreakWeeks: number;
  totalWorkouts: number;
  totalVolumeKg: number;
  uniqueExercises: number;
  totalPrEvents: number;
}

export function StatBlocks(props: StatBlocksProps) {
  const { level, xpInLevel, xpToNext, progress } = levelProgress(props.totalXp, props.levelInfo);

  return (
    <View>
      {/* Level */}
      <View style={styles.block}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockTitle}>Level {level}</Text>
          <Text style={styles.blockSubtle}>{props.totalXp} XP totais</Text>
        </View>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.barText}>
          {xpInLevel} / {xpToNext} XP — faltam {xpToNext - xpInLevel} pro level {level + 1}
        </Text>
      </View>

      {/* Streak */}
      <View style={styles.block}>
        <Text style={styles.blockTitle}>
          🔥 {props.currentStreakWeeks} {props.currentStreakWeeks === 1 ? "semana" : "semanas"} de streak
        </Text>
        {props.longestStreakWeeks > 0 && (
          <Text style={styles.blockSubtle}>Recorde: {props.longestStreakWeeks} semanas</Text>
        )}
      </View>

      {/* Mini-stats */}
      <View style={styles.block}>
        <View style={styles.statsRow}>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{props.totalWorkouts}</Text>
            <Text style={styles.miniStatLabel}>treinos</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{Math.round(props.totalVolumeKg)}</Text>
            <Text style={styles.miniStatLabel}>kg total</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{props.uniqueExercises}</Text>
            <Text style={styles.miniStatLabel}>exercícios</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{props.totalPrEvents}</Text>
            <Text style={styles.miniStatLabel}>PRs</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
