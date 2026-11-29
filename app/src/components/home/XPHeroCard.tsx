import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { AccentCard } from "../ui/AccentCard";
import { ProgressBar } from "../ui/ProgressBar";
import { theme } from "../../theme";
import { useUserStats, useWeekProgress } from "../../hooks/useUserStats";
import { levelProgress } from "../../utils/xp";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../../i18n/format";

const HERO = require("../../../assets/images/hero-athlete.webp");

export function XPHeroCard() {
  const { t } = useTranslation(["home", "profile"]);
  const { data: stats } = useUserStats();
  const week = useWeekProgress();
  const xp = stats ? levelProgress(stats.totalXp, stats.levelInfo) : null;
  // Espera a semana também (sem "0/3" falso antes dela chegar); se ela falhar, mostra o resto sem a linha.
  const weekSettled = week.data != null || week.isError;
  const ready = xp != null && weekSettled;

  return (
    <AccentCard
      color={theme.colors.yellow}
      radius={theme.radius.card}
      image={HERO}
      imageStyle={styles.hero}
      imageResizeMode="contain"
      style={styles.card}
    >
      {/* Até os stats chegarem: só a casca (mesma altura), sem skeleton; a barra monta com dados e anima uma vez. */}
      {ready ? (
        <>
          <View style={styles.column}>
            <Text style={styles.label}>{t("hero.progress")}</Text>
            <Text variant="display" tabular style={styles.level}>
              {t("profile:level.title", { level: xp.level })}
            </Text>
            {week.data != null ? (
              <Text tabular style={styles.label}>
                {t("hero.week", { done: week.data, goal: 3 })}
              </Text>
            ) : null}
          </View>
          <View style={[styles.column, styles.barColumn]}>
            <ProgressBar
              progress={xp.progress}
              trackColor={theme.colors.xpTrack}
              fillColor={theme.colors.onAccent}
            />
            <Text variant="display" tabular style={styles.xp}>
              {t("hero.xp", {
                current: formatNumber(xp.xpInLevel),
                target: formatNumber(xp.xpToNext),
              })}
            </Text>
          </View>
        </>
      ) : null}
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 176,
    paddingVertical: 20,
    paddingHorizontal: 22,
    justifyContent: "space-between",
  },
  // Prancha: right -33, top 0, 180×221, raio 24, center bottom/contain (a altura vence o bottom: 14 do CSS).
  hero: {
    right: -33,
    top: 0,
    bottom: undefined,
    width: 180,
    height: 221,
    borderRadius: theme.radius.cardSm,
  },
  column: { maxWidth: 200, gap: 4 },
  barColumn: { gap: 8 },
  label: { fontSize: 14, fontWeight: "600", color: theme.colors.inkYellow },
  level: {
    fontSize: 30,
    lineHeight: 30,
    fontWeight: "800",
    color: theme.colors.onAccent,
  },
  xp: { fontSize: 15, fontWeight: "700", color: theme.colors.onAccent },
});
