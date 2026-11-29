// app/src/components/social/MyRankBar.tsx
// Barra fixa "Sua posição" acima da tab bar flutuante.
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../../i18n/format";

export const MY_RANK_BAR_HEIGHT = 48;

interface MyRankBarProps {
  rank: number;
  level: number;
  xp: number;
  bottom: number;
}

export function MyRankBar({ rank, level, xp, bottom }: MyRankBarProps) {
  const { t } = useTranslation("social");
  const vars = { rank, level, xp: formatNumber(xp) };
  return (
    <View
      style={[styles.bar, { bottom }]}
      pointerEvents="none"
      accessible
      accessibilityLabel={t("myRank.a11y", vars)}
    >
      <Text variant="display" tabular style={styles.text}>
        {t("myRank.text", vars)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 20,
    right: 20,
    height: MY_RANK_BAR_HEIGHT,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.green,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },
  text: { fontSize: 15, fontWeight: "700", color: theme.colors.onAccent },
});
