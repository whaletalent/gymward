// app/src/components/LeaderboardRow.tsx
import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { LeaderboardEntry } from "../types";
import { Avatar } from "./Avatar";

export function LeaderboardRow({
  entry,
  onPress,
}: {
  entry: LeaderboardEntry;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.row, entry.isMe && styles.rowMe]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.rank}>{entry.rank}</Text>
      <View style={styles.avatarWrap}>
        <Avatar uri={entry.avatarUrl} name={entry.name} size={40} />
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
  avatarWrap: { marginRight: theme.spacing.md },
  info: { flex: 1 },
  name: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  username: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  right: { alignItems: "flex-end" },
  level: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
  xp: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
});
