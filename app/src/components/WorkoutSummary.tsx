import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "../theme";
import { Button } from "./ui/Button";

interface WorkoutSummaryProps {
  workoutName: string;
  durationSec: number;
  setsCompleted: number;
  totalVolume: number;
  onDone: () => void;
}

export function WorkoutSummary({ workoutName, durationSec, setsCompleted, totalVolume, onDone }: WorkoutSummaryProps) {
  const mins = Math.floor(durationSec / 60);

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🏆</Text>
      <Text style={styles.title}>Treino Concluído!</Text>
      <Text style={styles.workoutName}>{workoutName}</Text>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{mins}</Text>
          <Text style={styles.statLabel}>minutos</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{setsCompleted}</Text>
          <Text style={styles.statLabel}>séries</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{Math.round(totalVolume)}</Text>
          <Text style={styles.statLabel}>kg volume</Text>
        </View>
      </View>

      <View style={styles.xpBanner}>
        <Text style={styles.xpText}>+100 XP</Text>
      </View>

      <Button title="Fechar" onPress={onDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, justifyContent: "center", alignItems: "center", padding: theme.spacing.xl },
  emoji: { fontSize: 64, marginBottom: theme.spacing.md },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.xs },
  workoutName: { fontSize: theme.fontSize.lg, color: theme.colors.textSecondary, marginBottom: theme.spacing.xl },
  stats: { flexDirection: "row", gap: theme.spacing.xl, marginBottom: theme.spacing.xl },
  stat: { alignItems: "center" },
  statValue: { fontSize: theme.fontSize.xxxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary },
  statLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, marginTop: theme.spacing.xs },
  xpBanner: {
    backgroundColor: theme.colors.card, borderRadius: theme.borderRadius.lg,
    paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xl, borderWidth: 1, borderColor: theme.colors.primary,
  },
  xpText: { color: theme.colors.primary, fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.extrabold },
});
