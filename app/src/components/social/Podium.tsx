// app/src/components/social/Podium.tsx
// Pódio Gymward: #2 / #1 / #3, com o #1 ao centro, mais alto e com a coroa.
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { Icon } from "../ui/Icon";
import { PressableScale } from "../ui/PressableScale";
import { Avatar } from "../Avatar";
import { theme } from "../../theme";
import { LeaderboardEntry } from "../../types";
import { useTranslation } from "react-i18next";

interface PodiumProps {
  entries: LeaderboardEntry[];
  onPress: (userId: string) => void;
}

// Ordem visual: 2º, 1º, 3º (índice no array ordenado por rank)
const SLOTS = [
  { index: 1, bg: theme.colors.blue, height: 150, avatar: 52 },
  { index: 0, bg: theme.colors.yellow, height: 176, avatar: 56 },
  { index: 2, bg: theme.colors.coral, height: 136, avatar: 48 },
] as const;

export function Podium({ entries, onPress }: PodiumProps) {
  const { t } = useTranslation("social");
  if (entries.length === 0) return null;
  return (
    <View style={styles.row}>
      {SLOTS.map((slot) => {
        const e = entries[slot.index];
        if (!e) return <View key={slot.index} style={styles.slot} />;
        const first = slot.index === 0;
        return (
          <PressableScale
            key={e.userId}
            variant="card"
            // Mesmo tratamento "você" das linhas da lista: borda verde de 2px (sempre presente, só muda a cor)
            style={[
              styles.slot,
              styles.card,
              {
                backgroundColor: slot.bg,
                borderColor: e.isMe ? theme.colors.green : slot.bg,
                height: slot.height,
              },
            ]}
            onPress={() => onPress(e.userId)}
            accessibilityRole="button"
            accessibilityLabel={t(e.isMe ? "podium.a11yMe" : "podium.a11y", {
              rank: e.rank,
              name: e.name,
              level: e.level,
            })}
          >
            {first ? (
              <Icon name="crown" size={22} color={theme.colors.onAccent} />
            ) : null}
            <Avatar uri={e.avatarUrl} name={e.name} size={slot.avatar} />
            <Text style={styles.name} numberOfLines={1}>
              {e.name}
            </Text>
            <Text variant="display" tabular style={styles.meta}>
              {t("podium.rankLevel", { rank: e.rank, level: e.level })}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
    alignItems: "flex-end",
    marginBottom: 14,
  },
  slot: { flex: 1 },
  card: {
    borderRadius: theme.radius.cardSm,
    paddingHorizontal: 10,
    paddingVertical: 12,
    alignItems: "center",
    gap: 6,
    borderWidth: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: theme.colors.onAccent,
    maxWidth: "100%",
  },
  meta: { fontSize: 13, fontWeight: "700", color: theme.colors.onAccent },
});
