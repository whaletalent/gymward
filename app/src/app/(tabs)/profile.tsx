// app/src/app/(tabs)/profile.tsx
import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Switch, Pressable } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { router, type Href } from "expo-router";
import { useUserStats } from "../../hooks/useUserStats";
import { AchievementGrid } from "../../components/AchievementGrid";
import { StatBlocks } from "../../components/StatBlocks";
import { Avatar } from "../../components/Avatar";
import { useUploadAvatar } from "../../hooks/useAvatar";
import { isStreakReminderEnabled, setStreakReminderEnabled } from "../../services/notifications";
import { useAssessment } from "../../hooks/useAssessment";
import { AssessmentReminderCard } from "../../components/AssessmentReminderCard";
import { age, bmi, bmiClass, bmr, tdee } from "../../utils/metrics";

export default function ProfileScreen() {
  const tabSpace = useTabBarSpace();
  const { user, profile, logout } = useAuthStore();
  const { data: stats } = useUserStats();
  const uploadAvatar = useUploadAvatar();
  const { data: assessment } = useAssessment();

  let metrics: { imc: string; imcClass: string; tdee: number } | null = null;
  if (
    assessment &&
    assessment.weightKg != null &&
    assessment.heightCm != null &&
    assessment.birthDate &&
    assessment.biologicalSex &&
    assessment.activityLevel
  ) {
    const imc = bmi(assessment.weightKg, assessment.heightCm);
    const b = bmr(assessment.weightKg, assessment.heightCm, age(assessment.birthDate), assessment.biologicalSex);
    metrics = { imc: imc.toFixed(1), imcClass: bmiClass(imc), tdee: Math.round(tdee(b, assessment.activityLevel)) };
  }

  const [reminderEnabled, setReminderEnabled] = useState(false);

  useEffect(() => {
    isStreakReminderEnabled().then(setReminderEnabled);
  }, []);

  const handleToggleReminder = async (value: boolean) => {
    setReminderEnabled(value);
    await setStreakReminderEnabled(value);
  };

  const handleChangeAvatar = async () => {
    try {
      await uploadAvatar.mutateAsync();
    } catch (e: any) {
      Alert.alert("Avatar", e?.message ?? "Não foi possível atualizar a foto.");
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: tabSpace }]}>
        <Pressable
          onLongPress={__DEV__ ? () => router.push("/dev-ui" as Href) : undefined}
          delayLongPress={600}
        >
          <Text style={styles.title}>Perfil</Text>
        </Pressable>
        <TouchableOpacity style={styles.avatarSection} onPress={handleChangeAvatar} activeOpacity={0.8} disabled={uploadAvatar.isPending}>
          <View>
            <Avatar uri={profile?.avatarUrl} name={profile?.name ?? "?"} size={96} />
            {uploadAvatar.isPending && (
              <View style={styles.avatarOverlay}>
                <ActivityIndicator color={theme.colors.text} />
              </View>
            )}
          </View>
          <Text style={styles.avatarHint}>Toque para trocar a foto</Text>
        </TouchableOpacity>
        <Text style={styles.name}>{profile?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        {stats && (
          <StatBlocks
            totalXp={stats.totalXp}
            levelInfo={stats.levelInfo}
            currentStreakWeeks={stats.currentStreakWeeks}
            longestStreakWeeks={stats.longestStreakWeeks}
            totalWorkouts={stats.totalWorkouts}
            totalVolumeKg={stats.totalVolumeKg}
            uniqueExercises={stats.uniqueExercises}
            totalPrEvents={stats.totalPrEvents}
          />
        )}

        {metrics ? (
          <View style={styles.assessmentSection}>
            <View style={styles.assessmentHeader}>
              <Text style={styles.assessmentTitle}>Avaliação física</Text>
              <TouchableOpacity onPress={() => router.push("/assessment")}>
                <Text style={styles.assessmentEdit}>Editar</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricValue}>{metrics.imc}</Text>
                <Text style={styles.metricLabel}>IMC · {metrics.imcClass}</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricValue}>{metrics.tdee}</Text>
                <Text style={styles.metricLabel}>kcal/dia (estimado)</Text>
              </View>
            </View>
          </View>
        ) : (
          <AssessmentReminderCard />
        )}

        <View style={styles.achievementsSection}>
          <AchievementGrid />
        </View>

        <View style={styles.reminderRow}>
          <View style={styles.reminderInfo}>
            <Text style={styles.reminderTitle}>Lembrete de streak</Text>
            <Text style={styles.reminderSub}>Aviso no fim da semana se faltam treinos</Text>
          </View>
          <Switch
            value={reminderEnabled}
            onValueChange={handleToggleReminder}
            trackColor={{ true: theme.colors.primary, false: theme.colors.surfaceLight }}
            thumbColor={theme.colors.text}
          />
        </View>

        <View style={styles.logoutContainer}>
          <Button title="Sair" onPress={handleLogout} variant="ghost" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.lg, fontFamily: theme.fonts.title },
  name: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, fontFamily: theme.fonts.title },
  email: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs, marginBottom: theme.spacing.lg },
  achievementsSection: { marginTop: theme.spacing.lg, marginBottom: theme.spacing.xl },
  logoutContainer: { paddingTop: theme.spacing.lg },
  avatarSection: { alignItems: "center", marginBottom: theme.spacing.lg },
  avatarOverlay: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    borderRadius: 48, backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center", justifyContent: "center",
  },
  avatarHint: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: theme.spacing.sm },
  reminderRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  reminderInfo: { flex: 1, marginRight: theme.spacing.md },
  reminderTitle: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  reminderSub: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, marginTop: 2 },
  assessmentSection: { marginTop: theme.spacing.lg, marginBottom: theme.spacing.md },
  assessmentHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.sm },
  assessmentTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  assessmentEdit: { fontSize: theme.fontSize.sm, color: theme.colors.primary, fontWeight: theme.fontWeight.semibold },
  metricsRow: { flexDirection: "row", gap: theme.spacing.md },
  metricBox: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, alignItems: "center" },
  metricValue: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.bold, color: theme.colors.primary },
  metricLabel: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, marginTop: 2, textAlign: "center" },
});
