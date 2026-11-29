import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { Icon } from "../ui/Icon";
import { Avatar } from "../Avatar";
import { theme } from "../../theme";
import { useAuthStore } from "../../stores/authStore";
import { useUserStats } from "../../hooks/useUserStats";
import { useTranslation } from "react-i18next";
import { toUpper } from "../../i18n/format";

export function HomeHeader() {
  const { t } = useTranslation("home");
  const profile = useAuthStore((s) => s.profile);
  const { data: stats } = useUserStats();
  const firstName = profile?.name?.split(" ")[0] || t("header.fallbackName");
  const streak = stats?.currentStreakWeeks ?? 0;

  return (
    <View style={styles.row}>
      <Avatar
        uri={profile?.avatarUrl}
        name={profile?.name ?? firstName}
        size={52}
      />
      <View style={styles.titles}>
        <Text variant="display" style={styles.greeting} numberOfLines={1}>
          {toUpper(t("header.greeting", { name: firstName }))}
        </Text>
        <Text style={styles.subtitle}>{t("header.subtitle")}</Text>
      </View>
      {streak > 0 ? (
        <View
          style={styles.streak}
          accessible
          accessibilityLabel={t("header.streakA11y", { count: streak })}
        >
          <Icon name="flame" size={18} color={theme.colors.coral} />
          <Text variant="display" tabular style={styles.streakText}>
            {t("header.streakShort", { count: streak })}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  titles: { flex: 1, gap: 2 },
  greeting: {
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 0.22,
    color: theme.colors.text,
  },
  subtitle: { fontSize: 15, color: theme.colors.textSecondary },
  streak: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  streakText: { fontSize: 15, fontWeight: "700", color: theme.colors.coral },
});
