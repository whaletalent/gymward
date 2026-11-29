// app/src/components/WorkoutSummary.tsx
import React, { useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { Button } from "./ui/Button";
import { AchievementBadge } from "./ui/AchievementBadge";
import { AccentCard } from "./ui/AccentCard";
import { Icon } from "./ui/Icon";
import { popIn, riseIn } from "./ui/entering";
import { useCountUp } from "../hooks/useCountUp";
import { success } from "../utils/haptics";
import { FinishSessionResult } from "../types";
import { TIER_COLOR } from "./AchievementGrid";
import { useTranslation } from "react-i18next";
import { formatNumber, toUpper } from "../i18n/format";
import { achievementText, catalogLabel } from "../i18n/labels";

// Conquistas entram em onda depois do card de nível (popIn(6) = 300 ms): ~60 ms entre as primeiras,
// com intervalos que encolhem (60/50/40) e teto no 4º item — do 5º em diante chegam junto com o 4º.
const ACH_OFFSETS = [0, 60, 110, 150];
const achEntering = (i: number) =>
  popIn(6).delay(300 + ACH_OFFSETS[Math.min(i, ACH_OFFSETS.length - 1)]);

interface WorkoutSummaryProps {
  workoutName: string;
  result: FinishSessionResult;
  kcalEstimate: number | null;
  onDone: () => void;
}

// Contagem em ~30ms via useCountUp (setState, não animatedProps: Fabric pode ignorar updates de `text`).
function XpTotal({ value }: { value: number }) {
  const { t } = useTranslation("session");
  const shown = useCountUp(value);
  return (
    <Animated.View entering={popIn(5)}>
      <Text
        variant="display"
        tabular
        accessibilityLabel={t("summary.xpGained", {
          value: formatNumber(value),
        })}
        style={styles.xpTotal}
      >
        {t("summary.xpGained", { value: formatNumber(shown) })}
      </Text>
    </Animated.View>
  );
}

function XpLine({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.xpRow}>
      <Text style={styles.xpLine}>{label}</Text>
      <Text tabular style={styles.xpLine}>
        +{formatNumber(value)}
      </Text>
    </View>
  );
}

export function WorkoutSummary({
  workoutName,
  result,
  kcalEstimate,
  onDone,
}: WorkoutSummaryProps) {
  const { t } = useTranslation(["session", "common"]);
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const mins = Math.floor(result.durationSec / 60);
  const totalSets = result.xpBreakdown.sets / 10;
  const stats = [
    { key: "minutes", value: formatNumber(mins), label: t("summary.minutes") },
    { key: "sets", value: formatNumber(totalSets), label: t("summary.sets") },
    {
      key: "volume",
      value: formatNumber(Math.round(result.sessionVolumeKg)),
      label: t("summary.volume"),
    },
  ];

  useEffect(() => {
    success();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Animated.View entering={riseIn(0)} style={styles.heroText}>
            <Text variant="display" style={styles.title}>
              {t("summary.title")}
            </Text>
            <Text style={styles.workoutName} numberOfLines={2}>
              {workoutName}
            </Text>
          </Animated.View>
          <Animated.Image
            entering={popIn(1)}
            source={require("../../assets/images/summary.webp")}
            style={styles.heroImage}
            resizeMode="contain"
            accessibilityElementsHidden
            importantForAccessibility="no"
          />
        </View>

        <Animated.View entering={riseIn(2)} style={styles.stats}>
          {stats.map((s) => (
            <View key={s.key} style={styles.stat}>
              <Text variant="display" tabular style={styles.statValue}>
                {s.value}
              </Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        {kcalEstimate != null && (
          <Animated.View entering={riseIn(3)} style={styles.kcal}>
            <Icon name="flame" size={16} color={theme.colors.coral} />
            <Text tabular style={styles.kcalText}>
              {t("summary.kcalEstimate", {
                value: formatNumber(Math.round(kcalEstimate)),
              })}
            </Text>
          </Animated.View>
        )}

        <Animated.View entering={riseIn(4)}>
          <AccentCard
            color={theme.colors.green}
            radius={theme.radius.card}
            style={styles.xpCard}
          >
            <XpTotal value={result.xpTotalGained} />
            <View style={styles.xpDivider} />
            <XpLine
              label={t("summary.xpSets", { count: totalSets })}
              value={result.xpBreakdown.sets}
            />
            <XpLine
              label={t("summary.xpWorkout")}
              value={result.xpBreakdown.workout}
            />
            {result.xpBreakdown.streak > 0 && (
              <XpLine
                label={t("summary.xpStreak")}
                value={result.xpBreakdown.streak}
              />
            )}
            {result.xpBreakdown.achievements > 0 && (
              <XpLine
                label={t("summary.xpAchievements")}
                value={result.xpBreakdown.achievements}
              />
            )}
          </AccentCard>
        </Animated.View>

        {result.levelUp && (
          <Animated.View entering={popIn(5)}>
            <AccentCard
              color={theme.colors.yellow}
              radius={theme.radius.cardSm}
              style={styles.tile}
            >
              <Text style={styles.levelLabel}>{t("summary.levelUp")}</Text>
              <Text variant="display" tabular style={styles.levelText}>
                {t("summary.levelChange", {
                  from: result.levelBefore,
                  to: result.levelAfter,
                })}
              </Text>
            </AccentCard>
          </Animated.View>
        )}

        {result.achievementsUnlocked.map((ach, i) => (
          // Movimento reduzido: aparecem todas de uma vez, sem atraso.
          <Animated.View
            key={ach.id}
            entering={reduced ? undefined : achEntering(i)}
          >
            <AccentCard
              color={TIER_COLOR[ach.tier]}
              radius={theme.radius.cardSm}
              style={[styles.tile, styles.achRow]}
            >
              <AchievementBadge id={ach.id} tier={ach.tier} size={48} />
              <View style={styles.achInfo}>
                <Text style={styles.achTier}>
                  {t("summary.achievementTier", {
                    tier: toUpper(catalogLabel("tier", ach.tier)),
                    xp: formatNumber(ach.xpReward),
                  })}
                </Text>
                <Text variant="display" style={styles.achName}>
                  {achievementText(ach.id, "name", ach.name)}
                </Text>
              </View>
            </AccentCard>
          </Animated.View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) + 12 },
        ]}
      >
        <Button
          title={t("common:actions.close")}
          onPress={onDone}
          size="lg"
          style={styles.close}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { paddingHorizontal: 20, paddingBottom: 16, gap: 12 },
  hero: {
    flexDirection: "row",
    alignItems: "stretch",
    height: 150,
    marginBottom: 0,
  },
  heroText: { flex: 1, justifyContent: "center", gap: 6 },
  title: {
    fontSize: theme.fontSize.xxl,
    lineHeight: 30,
    fontWeight: "800",
    color: theme.colors.text,
  },
  workoutName: { fontSize: 14, color: theme.colors.textSecondary },
  heroImage: { width: 150, height: "100%" },

  stats: { flexDirection: "row", gap: 8 },
  stat: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 12,
  },
  statValue: { fontSize: 24, fontWeight: "700", color: theme.colors.text },
  statLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },

  kcal: {
    height: 40,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  kcalText: { fontSize: 14, fontWeight: "600", color: theme.colors.coral },

  xpCard: { paddingVertical: 16, paddingHorizontal: 18, gap: 8 },
  xpTotal: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    color: theme.colors.onAccent,
  },
  xpDivider: { height: 1, backgroundColor: theme.colors.xpTrack },
  xpRow: { flexDirection: "row", justifyContent: "space-between" },
  xpLine: { fontSize: 14, fontWeight: "600", color: theme.colors.onAccent },

  tile: { padding: 14, gap: 4 },
  levelLabel: {
    fontSize: theme.fontSize.sm,
    fontWeight: "700",
    color: theme.colors.inkYellow,
  },
  levelText: {
    fontSize: theme.fontSize.xl,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  achRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  achInfo: { flex: 1, gap: 4 },
  achTier: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.7,
    color: theme.colors.onAccent,
  },
  achName: {
    fontSize: theme.fontSize.lg,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },

  footer: { paddingHorizontal: 20, paddingTop: 12 },
  close: { backgroundColor: theme.colors.text },
});
