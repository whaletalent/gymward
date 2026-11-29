// app/src/components/AssessmentReminderCard.tsx
import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { Text } from "./ui/Text";
import { Icon } from "./ui/Icon";
import { PressableScale } from "./ui/PressableScale";
import { router } from "expo-router";
import { theme } from "../theme";
import { useTranslation } from "react-i18next";
import { useAssessment, isAssessmentComplete } from "../hooks/useAssessment";

// Card não-bloqueante: aparece enquanto a avaliação física não foi concluída.
export function AssessmentReminderCard({
  style,
}: {
  style?: StyleProp<ViewStyle>;
}) {
  const { t } = useTranslation("assessment");
  const { data: assessment } = useAssessment();
  if (isAssessmentComplete(assessment)) return null;

  return (
    <PressableScale
      variant="card"
      style={[styles.card, style]}
      onPress={() => router.push("/assessment")}
      accessibilityRole="button"
      accessibilityLabel={t("reminder.title")}
    >
      <View style={styles.iconTile}>
        <Icon name="clipboard" size={22} color={theme.colors.onAccent} />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>{t("reminder.title")}</Text>
        <Text style={styles.sub}>{t("reminder.body")}</Text>
      </View>
      <Icon name="chevron-right" size={18} color={theme.colors.textSecondary} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: theme.spacing.md,
    gap: 14,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.tileSm,
    backgroundColor: theme.colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  body: { flex: 1, gap: 2 },
  title: { fontSize: 15, fontWeight: "700", color: theme.colors.text },
  sub: { fontSize: 13, lineHeight: 17, color: theme.colors.textSecondary },
});
