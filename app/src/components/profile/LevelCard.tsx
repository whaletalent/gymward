// Cartão amarelo de level: "Level n", XP totais, barra (preenche uma vez ao montar) e quanto falta.
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { AccentCard } from "../ui/AccentCard";
import { ProgressBar } from "../ui/ProgressBar";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../../i18n/format";

interface LevelCardProps {
  level: number;
  totalXp: number;
  xpInLevel: number;
  xpToNext: number;
}

export function LevelCard({
  level,
  totalXp,
  xpInLevel,
  xpToNext,
}: LevelCardProps) {
  const { t } = useTranslation("profile");
  const progress = xpToNext > 0 ? Math.min(1, xpInLevel / xpToNext) : 0;
  return (
    <AccentCard color={theme.colors.yellow} radius={28} style={styles.card}>
      <View style={styles.top}>
        <Text variant="display" tabular style={styles.level}>
          {t("level.title", { level })}
        </Text>
        <Text tabular style={styles.total}>
          {t("level.total", { xp: formatNumber(totalXp) })}
        </Text>
      </View>
      <ProgressBar
        progress={progress}
        trackColor={theme.colors.xpTrack}
        fillColor={theme.colors.onAccent}
      />
      <Text tabular style={styles.line}>
        {t("level.progress", {
          current: formatNumber(xpInLevel),
          target: formatNumber(xpToNext),
          left: formatNumber(Math.max(0, xpToNext - xpInLevel)),
          next: level + 1,
        })}
      </Text>
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: { paddingVertical: 16, paddingHorizontal: 18, gap: 8 },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  level: { fontSize: 24, fontWeight: "700", color: theme.colors.onAccent },
  total: { fontSize: 13, fontWeight: "700", color: theme.colors.inkYellow },
  line: { fontSize: 13, fontWeight: "600", color: theme.colors.inkYellow },
});
