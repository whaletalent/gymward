// app/src/components/LeaderboardRow.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { theme } from "../theme";
import { LeaderboardEntry } from "../types";

export function LeaderboardRow({
  entry,
  onPress,
}: {
  entry: LeaderboardEntry;
  onPress: () => void;
}) {
  const initial = (entry.name?.[0] ?? "?").toUpperCase();
  return (
    <TouchableOpacity
      style={[styles.row, entry.isMe && styles.rowMe]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.rank}>{entry.rank}</Text>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{entry.name}</Text>
        {entry.username ? <Text style={styles.username}>@{entry.username}</Text> : null}
      </View>
      <View style={styles.right}>
        <Text style={styles.level}>Lv {entry.level}</Text>
        <Text style={styles.xp}>{entry.totalXp} XP</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  rowMe: { borderColor: theme.colors.primary, borderWidth: 2 },
  rank: { width: 32, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold, color: theme.colors.textSecondary },
  avatar: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.card,
    alignItems: "center", justifyContent: "center", marginRight: theme.spacing.md,
  },
  avatarText: { color: theme.colors.text, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.lg },
  info: { flex: 1 },
  name: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  username: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  right: { alignItems: "flex-end" },
  level: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
  xp: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
});
