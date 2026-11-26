import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { TAB_BAR_SPACE } from "../../components/ui/FloatingTabBar";
import { router } from "expo-router";
import { theme } from "../../theme";
import { useAuthStore } from "../../stores/authStore";
import { useNextWorkout } from "../../hooks/useWorkouts";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { WorkoutCard } from "../../components/WorkoutCard";
import { XPBar } from "../../components/XPBar";
import { AssessmentReminderCard } from "../../components/AssessmentReminderCard";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const profile = useAuthStore((s) => s.profile);
  const { nextWorkout, isLoading } = useNextWorkout();
  const startNew = useWorkoutDraft((s) => s.startNew);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: TAB_BAR_SPACE + insets.bottom }]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Fala, {profile?.name?.split(" ")[0] || "Atleta"}!</Text>
            <Text style={styles.subtitle}>Bora treinar?</Text>
          </View>
        </View>

        <XPBar />

        <AssessmentReminderCard />

        <Text style={styles.sectionTitle}>Próximo Treino</Text>

        {isLoading ? (
          <ActivityIndicator color={theme.colors.primary} size="large" />
        ) : nextWorkout ? (
          <>
            <WorkoutCard
              workout={nextWorkout}
              onPress={() => {}}
              onStart={(w) => router.push(`/workout/session?workoutId=${w.id}`)}
            />
            <TouchableOpacity onPress={() => router.push("/workouts")} activeOpacity={0.7}>
              <Text style={styles.seeAll}>Ver todos os treinos →</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.emptyCta}
            activeOpacity={0.8}
            onPress={() => { startNew(); router.push("/workout/create"); }}
          >
            <Text style={styles.emptyCtaTitle}>Criar seu primeiro treino</Text>
            <Text style={styles.emptyCtaText}>Monte seu plano e comece a ganhar XP.</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.lg },
  greeting: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, fontFamily: theme.fonts.title },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  sectionTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.md, fontFamily: theme.fonts.title },
  seeAll: {
    color: theme.colors.primary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold,
    textAlign: "center", paddingVertical: theme.spacing.md,
  },
  emptyCta: {
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.lg,
    borderWidth: 2, borderColor: theme.colors.primary, borderStyle: "dashed",
    padding: theme.spacing.xl, alignItems: "center",
  },
  emptyCtaTitle: { color: theme.colors.primary, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold },
  emptyCtaText: { color: theme.colors.textMuted, fontSize: theme.fontSize.md, marginTop: theme.spacing.xs, textAlign: "center" },
});
