// app/src/app/achievements.tsx
// Grade completa de conquistas ("Ver todas" do Perfil e do perfil de amigo). `userId` ausente = eu.
import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Text } from "../components/ui/Text";
import { Icon } from "../components/ui/Icon";
import { PressableScale } from "../components/ui/PressableScale";
import { riseIn } from "../components/ui/entering";
import { AchievementGrid } from "../components/AchievementGrid";
import { useAchievementsCatalog, useUnlockedAchievementIds } from "../hooks/useAchievements";
import { theme } from "../theme";

export default function AchievementsScreen() {
  const insets = useSafeAreaInsets();
  const { userId } = useLocalSearchParams<{ userId?: string }>();
  const uid = userId ? String(userId) : undefined;
  const { data: catalog } = useAchievementsCatalog();
  const { data: unlockedIds } = useUnlockedAchievementIds(uid);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <PressableScale
          style={styles.back}
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)/profile"))}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Icon name="chevron-left" size={20} color={theme.colors.text} strokeWidth={2} />
        </PressableScale>
        <Text variant="display" accessibilityRole="header" style={styles.title}>Conquistas</Text>
        {catalog ? (
          <Text variant="display" tabular style={styles.count}>
            {unlockedIds?.size ?? 0} / {catalog.length}
          </Text>
        ) : null}
      </Animated.View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={riseIn(1)}>
          <AchievementGrid userId={uid} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingHorizontal: 20, gap: 16 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { flex: 1, fontSize: 24, fontWeight: "700", color: theme.colors.text },
  count: { fontSize: 15, fontWeight: "600", color: theme.colors.textSecondary },
});
