// app/src/app/(tabs)/profile.tsx
import { mutationErrorMessage } from "../../utils/mutationError";
import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
  ActivityIndicator,
} from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { router, type Href } from "expo-router";
import { useUserStats } from "../../hooks/useUserStats";
import { useAssessment } from "../../hooks/useAssessment";
import {
  useAchievementsCatalog,
  useUnlockedAchievementIds,
} from "../../hooks/useAchievements";
import { StatBlocks } from "../../components/StatBlocks";
import { useUploadAvatar } from "../../hooks/useAvatar";
import {
  isStreakReminderEnabled,
  setStreakReminderEnabled,
} from "../../services/notifications";
import { levelProgress } from "../../utils/xp";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { LevelCard } from "../../components/profile/LevelCard";
import { StreakCard } from "../../components/profile/StreakCard";
import { AssessmentCard } from "../../components/profile/AssessmentCard";
import { ProfileAchievements } from "../../components/profile/AchievementsRow";
import { SegmentedControl } from "../../components/ui/SegmentedControl";
import { useTranslation } from "react-i18next";
import { LanguagePreference, useLanguageStore } from "../../i18n/language";

const LANGUAGE_OPTIONS: LanguagePreference[] = ["system", "en", "pt-BR"];

// Tab root: sem entradas. Só a barra do LevelCard preenche ao montar.
// O corpo só monta quando stats, avaliação e conquistas terminaram de carregar (sucesso ou erro):
// antes disso, cabeçalho + spinner, pra nada aparecer aos pedaços nem empurrar o layout.
export default function ProfileScreen() {
  const { t } = useTranslation(["profile", "common"]);
  const tabSpace = useTabBarSpace();
  const languagePref = useLanguageStore((s) => s.preference);
  const setLanguagePref = useLanguageStore((s) => s.setPreference);
  const { user, profile, logout } = useAuthStore();
  const statsQuery = useUserStats();
  const stats = statsQuery.data;
  // Mesmas queries que AssessmentCard e ProfileAchievements usam (o cache as compartilha).
  const assessmentQuery = useAssessment();
  const catalogQuery = useAchievementsCatalog();
  const unlockedQuery = useUnlockedAchievementIds();
  const ready =
    !statsQuery.isPending &&
    !assessmentQuery.isPending &&
    !catalogQuery.isPending &&
    !unlockedQuery.isPending;
  const uploadAvatar = useUploadAvatar();
  const xp = stats ? levelProgress(stats.totalXp, stats.levelInfo) : null;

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
    } catch (e) {
      Alert.alert(t("avatar.title"), mutationErrorMessage(e));
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: tabSpace }]}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader
          avatarUrl={profile?.avatarUrl}
          name={profile?.name ?? ""}
          subtitle={user?.email}
          onAvatarPress={handleChangeAvatar}
          avatarBusy={uploadAvatar.isPending}
          onNameLongPress={
            __DEV__ ? () => router.push("/dev-ui" as Href) : undefined
          }
        />

        {!ready ? (
          <ActivityIndicator
            color={theme.colors.green}
            size="large"
            style={styles.loading}
          />
        ) : (
          <>
            {stats && xp ? (
              <>
                <LevelCard
                  level={xp.level}
                  totalXp={stats.totalXp}
                  xpInLevel={xp.xpInLevel}
                  xpToNext={xp.xpToNext}
                />
                <View style={styles.pair}>
                  <StreakCard
                    weeks={stats.currentStreakWeeks}
                    best={stats.longestStreakWeeks}
                    style={styles.half}
                  />
                  <StatBlocks
                    totalWorkouts={stats.totalWorkouts}
                    totalVolumeKg={stats.totalVolumeKg}
                    uniqueExercises={stats.uniqueExercises}
                    totalPrEvents={stats.totalPrEvents}
                    style={styles.half}
                  />
                </View>
              </>
            ) : null}

            <AssessmentCard />

            <ProfileAchievements
              onSeeAll={() => router.push("/achievements")}
            />

            <View style={styles.reminderRow}>
              <View style={styles.reminderInfo}>
                <Text style={styles.reminderTitle}>{t("reminder.title")}</Text>
                <Text style={styles.reminderSub}>{t("reminder.subtitle")}</Text>
              </View>
              <Switch
                value={reminderEnabled}
                onValueChange={handleToggleReminder}
                trackColor={{
                  true: theme.colors.green,
                  false: theme.colors.elevated,
                }}
                ios_backgroundColor={theme.colors.elevated}
                thumbColor={theme.colors.text}
                accessibilityLabel={t("reminder.title")}
              />
            </View>

            <View style={styles.languageCard}>
              <Text style={styles.reminderTitle}>
                {t("common:language.title")}
              </Text>
              <SegmentedControl
                options={LANGUAGE_OPTIONS.map((o) => t(`common:language.${o}`))}
                value={LANGUAGE_OPTIONS.indexOf(languagePref)}
                onChange={(i) => setLanguagePref(LANGUAGE_OPTIONS[i])}
              />
            </View>

            <Button
              title={t("logout")}
              onPress={handleLogout}
              variant="ghost"
              style={styles.logout}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { paddingHorizontal: 20, paddingTop: 12, gap: 12 },
  pair: { flexDirection: "row", gap: 10 },
  half: { flex: 1 },
  loading: { marginVertical: theme.spacing.xl },
  reminderRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginTop: 4,
  },
  languageCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 10,
  },
  reminderInfo: { flex: 1, marginRight: theme.spacing.md, gap: 2 },
  reminderTitle: { fontSize: 15, fontWeight: "700", color: theme.colors.text },
  reminderSub: {
    fontSize: 13,
    lineHeight: 17,
    color: theme.colors.textSecondary,
  },
  logout: { marginTop: 4 },
});
