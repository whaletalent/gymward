import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { AccentCard } from "../ui/AccentCard";
import { ProgressBar } from "../ui/ProgressBar";
import { theme } from "../../theme";
import { useUserStats, useWeekProgress } from "../../hooks/useUserStats";
import { levelProgress } from "../../utils/xp";

const HERO = require("../../../assets/images/hero-athlete.webp");

export function XPHeroCard() {
  const { data: stats } = useUserStats();
  const { data: weekProgress } = useWeekProgress();
  const xp = stats ? levelProgress(stats.totalXp, stats.levelInfo) : null;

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
      {xp ? (
        <>
          <View style={styles.column}>
            <Text style={styles.label}>Progresso</Text>
            <Text variant="display" tabular style={styles.level}>Level {xp.level}</Text>
            <Text tabular style={styles.label}>Esta semana: {weekProgress ?? 0}/3 treinos</Text>
          </View>
          <View style={[styles.column, styles.barColumn]}>
            <ProgressBar progress={xp.progress} trackColor={theme.colors.xpTrack} fillColor={theme.colors.onAccent} />
            <Text variant="display" tabular style={styles.xp}>{xp.xpInLevel} / {xp.xpToNext} XP</Text>
          </View>
        </>
      ) : null}
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: { height: 176, paddingVertical: 20, paddingHorizontal: 22, justifyContent: "space-between" },
  // Prancha: right -33, top 0, 180×221, center bottom/contain (a altura vence o bottom: 14 do CSS).
  hero: { right: -33, top: 0, bottom: undefined, width: 180, height: 221 },
  column: { maxWidth: 200, gap: 4 },
  barColumn: { gap: 8 },
  label: { fontSize: 14, fontWeight: "600", color: theme.colors.inkYellow },
  level: { fontSize: 30, lineHeight: 30, fontWeight: "800", color: theme.colors.onAccent },
  xp: { fontSize: 15, fontWeight: "700", color: theme.colors.onAccent },
});
