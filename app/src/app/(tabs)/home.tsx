import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { PressableScale } from "../../components/ui/PressableScale";
import { router } from "expo-router";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";
import { useNextWorkout } from "../../hooks/useWorkouts";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { AssessmentReminderCard } from "../../components/AssessmentReminderCard";
import { HomeHeader } from "../../components/home/HomeHeader";
import { XPHeroCard } from "../../components/home/XPHeroCard";
import { NextWorkoutCard } from "../../components/home/NextWorkoutCard";

// Tab root: sem animação de entrada; só a barra de XP preenche ao montar.
export default function HomeScreen() {
  const { t } = useTranslation(["home", "common"]);
  const tabSpace = useTabBarSpace();
  const { nextWorkout, nextIndex, isLoading } = useNextWorkout();
  const startNew = useWorkoutDraft((s) => s.startNew);

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabSpace }]}
      >
        <HomeHeader />

        <XPHeroCard />

        <AssessmentReminderCard style={styles.reminder} />

        <View style={styles.sectionHeader}>
          <Text variant="display" style={styles.sectionTitle}>
            {t("nextWorkout")}
          </Text>
          {/* Só com treino pra ver: some no loading e no estado vazio (o CTA já leva a criar). */}
          {!isLoading && nextWorkout ? (
            <PressableScale
              onPress={() => router.push("/workouts")}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityRole="link"
            >
              <Text style={styles.seeAll}>{t("common:actions.seeAll")}</Text>
            </PressableScale>
          ) : null}
        </View>

        {isLoading ? (
          <View style={styles.loading}>
            <ActivityIndicator color={theme.colors.green} size="large" />
          </View>
        ) : nextWorkout ? (
          <NextWorkoutCard
            workout={nextWorkout}
            index={nextIndex}
            onStart={(w) => router.push(`/workout/session?workoutId=${w.id}`)}
          />
        ) : (
          <PressableScale
            variant="card"
            style={styles.emptyCta}
            onPress={() => {
              startNew();
              router.push("/workout/create");
            }}
            accessibilityRole="button"
          >
            <Text variant="display" style={styles.emptyCtaTitle}>
              {t("empty.title")}
            </Text>
            <Text style={styles.emptyCtaText}>{t("empty.body")}</Text>
          </PressableScale>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { paddingHorizontal: 20, paddingTop: 12, gap: 16 },
  reminder: { marginBottom: 0 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginTop: 4,
  },
  sectionTitle: { fontSize: 21, fontWeight: "700", color: theme.colors.text },
  seeAll: { fontSize: 14, fontWeight: "600", color: theme.colors.green },
  loading: { height: 300, alignItems: "center", justifyContent: "center" },
  emptyCta: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    borderWidth: 2,
    borderColor: theme.colors.green,
    borderStyle: "dashed",
    padding: theme.spacing.xl,
    alignItems: "center",
  },
  emptyCtaTitle: { color: theme.colors.green, fontSize: 18, fontWeight: "800" },
  emptyCtaText: {
    color: theme.colors.textMuted,
    fontSize: 15,
    marginTop: theme.spacing.xs,
    textAlign: "center",
  },
});
