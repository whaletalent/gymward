// Cartão coral de streak semanal: "<n> sem", "de streak" e o recorde.
import React from "react";
import { StyleSheet, StyleProp, ViewStyle } from "react-native";
import { Text } from "../ui/Text";
import { AccentCard } from "../ui/AccentCard";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";

export function StreakCard({
  weeks,
  best,
  style,
}: {
  weeks: number;
  best: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { t } = useTranslation("profile");
  return (
    <AccentCard
      color={theme.colors.coral}
      radius={theme.radius.cardSm}
      style={[styles.card, style]}
    >
      <Text variant="display" tabular style={styles.value}>
        {t("streak.value", { count: weeks })}
      </Text>
      <Text style={styles.label}>{t("streak.label")}</Text>
      <Text tabular style={styles.best}>
        {t("streak.best", { count: best })}
      </Text>
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, gap: 2 },
  value: {
    fontSize: 26,
    lineHeight: 28,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  label: { fontSize: 13, fontWeight: "700", color: theme.colors.onAccent },
  best: { fontSize: 12, fontWeight: "600", color: theme.colors.inkCoral },
});
