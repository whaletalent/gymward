import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { theme } from "../../theme";
import { useAuthStore } from "../../stores/authStore";
import { useWorkouts } from "../../hooks/useWorkouts";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { WorkoutCard } from "../../components/WorkoutCard";
import { XPBar } from "../../components/XPBar";
import { AssessmentReminderCard } from "../../components/AssessmentReminderCard";

export default function HomeScreen() {
  const profile = useAuthStore((s) => s.profile);
  const { data: workouts, isLoading } = useWorkouts();
  const startNew = useWorkoutDraft((s) => s.startNew);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Fala, {profile?.name?.split(" ")[0] || "Atleta"}!</Text>
            <Text style={styles.subtitle}>Bora treinar?</Text>
          </View>
        </View>

        <XPBar />

        <AssessmentReminderCard />

        <TouchableOpacity
          style={styles.startButton}
          activeOpacity={0.8}
          onPress={() => { startNew(); router.push("/workout/create"); }}
        >
          <Text style={styles.startButtonText}>+ NOVO TREINO</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Seus Treinos</Text>

        {isLoading ? (
          <ActivityIndicator color={theme.colors.primary} size="large" />
        ) : workouts?.length ? (
          workouts.map((w) => (
            <WorkoutCard
              key={w.id}
              workout={w}
              onPress={() => {}}
              onStart={(workout) => router.push(`/workout/session?workoutId=${workout.id}`)}
            />
          ))
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Nenhum treino ainda. Toque no botão acima para criar!
            </Text>
          </View>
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
  startButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  startButtonText: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold, letterSpacing: 2 },
  sectionTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.md, fontFamily: theme.fonts.title },
  placeholder: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.lg, alignItems: "center" },
  placeholderText: { color: theme.colors.textMuted, fontSize: theme.fontSize.md, textAlign: "center" },
});
