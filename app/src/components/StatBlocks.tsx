// app/src/components/StatBlocks.tsx
// Ladrilho escuro 2×2 de estatísticas (treinos, kg total, exercícios, PRs) — Perfil e perfil de amigo.
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";

interface StatBlocksProps {
  totalWorkouts: number;
  totalVolumeKg: number;
  uniqueExercises: number;
  totalPrEvents: number;
  style?: StyleProp<ViewStyle>;
}

// 312400 → "312k"; abaixo de 10 mil mostra o número inteiro.
function formatKg(kg: number) {
  const n = Math.round(kg);
  return n >= 10000 ? `${Math.round(n / 1000)}k` : String(n);
}

export function StatBlocks({
  totalWorkouts,
  totalVolumeKg,
  uniqueExercises,
  totalPrEvents,
  style,
}: StatBlocksProps) {
  const items = [
    { value: String(totalWorkouts), label: "treinos" },
    { value: formatKg(totalVolumeKg), label: "kg total" },
    { value: String(uniqueExercises), label: "exercícios" },
    { value: String(totalPrEvents), label: "PRs" },
  ];
  return (
    <View style={[styles.tile, style]}>
      {[items.slice(0, 2), items.slice(2)].map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((it) => (
            <View key={it.label} style={styles.cell}>
              <Text
                variant="display"
                tabular
                style={styles.value}
                numberOfLines={1}
              >
                {it.value}
              </Text>
              <Text style={styles.label} numberOfLines={1}>
                {it.label}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 6,
    justifyContent: "center",
  },
  row: { flexDirection: "row", gap: 10 },
  cell: { flex: 1 },
  value: { fontSize: 18, fontWeight: "700", color: theme.colors.text },
  label: { fontSize: 12, color: theme.colors.textSecondary },
});
