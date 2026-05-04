import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { theme } from "../theme";
import { Button } from "./ui/Button";
import { FinishSessionResult } from "../types";
import { TIER_BORDER } from "../utils/tiers";

interface WorkoutSummaryProps {
  workoutName: string;
  result: FinishSessionResult;
  onDone: () => void;
}

export function WorkoutSummary({ workoutName, result, onDone }: WorkoutSummaryProps) {
  const mins = Math.floor(result.durationSec / 60);
  const totalSets = result.xpBreakdown.sets / 10;
  const [revealedAchievements, setRevealedAchievements] = useState(0);

  useEffect(() => {
    if (result.achievementsUnlocked.length === 0) return;
    const interval = setInterval(() => {
      setRevealedAchievements((n) => {
        if (n >= result.achievementsUnlocked.length) {
          clearInterval(interval);
          return n;
        }
        return n + 1;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [result.achievementsUnlocked.length]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.emoji}>🏆</Text>
      <Text style={styles.title}>Treino Concluído!</Text>
      <Text style={styles.workoutName}>{workoutName}</Text>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mins}</Text>
          <Text style={styles.statLabel}>minutos</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{totalSets}</Text>
          <Text style={styles.statLabel}>séries</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{Math.round(result.sessionVolumeKg)}</Text>
          <Text style={styles.statLabel}>kg volume</Text>
        </View>
      </View>

      <View style={styles.xpCard}>
        <Text style={styles.xpTotal}>+{result.xpTotalGained} XP</Text>
        <View style={styles.xpDivider} />
        <View style={styles.xpRow}>
          <Text style={styles.xpLabel}>Séries ({totalSets}×10)</Text>
          <Text style={styles.xpValue}>+{result.xpBreakdown.sets}</Text>
        </View>
        <View style={styles.xpRow}>
          <Text style={styles.xpLabel}>Treino finalizado</Text>
          <Text style={styles.xpValue}>+{result.xpBreakdown.workout}</Text>
        </View>
        {result.xpBreakdown.streak > 0 && (
          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>Bônus de semana (3º)</Text>
            <Text style={styles.xpValue}>+{result.xpBreakdown.streak}</Text>
          </View>
        )}
        {result.xpBreakdown.achievements > 0 && (
          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>Conquistas desbloqueadas</Text>
            <Text style={styles.xpValue}>+{result.xpBreakdown.achievements}</Text>
          </View>
        )}
      </View>

      {result.levelUp && (
        <View style={styles.levelUpCard}>
          <Text style={styles.levelUpEmoji}>🎉</Text>
          <Text style={styles.levelUpText}>
            Level {result.levelBefore} → Level {result.levelAfter}
          </Text>
        </View>
      )}

      {result.achievementsUnlocked.slice(0, revealedAchievements).map((ach) => (
        <View key={ach.id} style={[styles.achievementCard, { borderColor: TIER_BORDER[ach.tier] }]}>
          <Text style={styles.achievementIcon}>{ach.icon}</Text>
          <View style={styles.achievementInfo}>
            <Text style={styles.achievementName}>{ach.name}</Text>
            <Text style={styles.achievementTier}>{ach.tier.toUpperCase()} — +{ach.xpReward} XP</Text>
          </View>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button
          title="Fechar"
          onPress={onDone}
          disabled={revealedAchievements < result.achievementsUnlocked.length}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.xl, alignItems: "center" },
  emoji: { fontSize: 64, marginBottom: theme.spacing.md },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.xs },
  workoutName: { fontSize: theme.fontSize.lg, color: theme.colors.textSecondary, marginBottom: theme.spacing.xl, textAlign: "center" },
  stats: { flexDirection: "row", gap: theme.spacing.xl, marginBottom: theme.spacing.xl },
  stat: { alignItems: "center" },
  statValue: { fontSize: theme.fontSize.xxxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary },
  statLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, marginTop: theme.spacing.xs },

  xpCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    width: "100%",
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  xpTotal: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.extrabold,
    color: theme.colors.primary,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  xpDivider: { height: 1, backgroundColor: theme.colors.surfaceLight, marginVertical: theme.spacing.sm },
  xpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  xpLabel: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary },
  xpValue: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },

  levelUpCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
    width: "100%",
    marginBottom: theme.spacing.lg,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: "center",
  },
  levelUpEmoji: { fontSize: 40, marginBottom: theme.spacing.sm },
  levelUpText: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary },

  achievementCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    width: "100%",
    marginBottom: theme.spacing.sm,
    borderWidth: 2,
  },
  achievementIcon: { fontSize: 32, marginRight: theme.spacing.md },
  achievementInfo: { flex: 1 },
  achievementName: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  achievementTier: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginTop: 2 },

  buttonContainer: { marginTop: theme.spacing.lg, width: "100%" },
});
