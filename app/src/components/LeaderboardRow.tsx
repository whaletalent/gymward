// app/src/components/LeaderboardRow.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { PressableScale } from "./ui/PressableScale";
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
    <PressableScale
      variant="card"
      style={[styles.row, entry.isMe && styles.rowMe]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text variant="display" tabular style={styles.rank}>
        {entry.rank}
      </Text>
      <Avatar uri={entry.avatarUrl} name={entry.name} size={40} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {entry.name}
        </Text>
        {entry.username ? (
          <Text style={styles.username} numberOfLines={1}>
            @{entry.username}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>
        <Text variant="display" tabular style={styles.level}>
          Lv {entry.level}
        </Text>
        <Text tabular style={styles.xp}>
          {entry.totalXp} XP
        </Text>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.tile,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 6,
    borderWidth: 2,
    borderColor: theme.colors.surface,
  },
  rowMe: { borderColor: theme.colors.green },
  rank: {
    width: 24,
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.textSecondary,
  },
  info: { flex: 1 },
  name: { color: theme.colors.text, fontSize: 15, fontWeight: "700" },
  username: { color: theme.colors.textSecondary, fontSize: 13 },
  right: { alignItems: "flex-end" },
  level: { color: theme.colors.text, fontSize: 15, fontWeight: "700" },
  xp: { color: theme.colors.textSecondary, fontSize: 12 },
});
