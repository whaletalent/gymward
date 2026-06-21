// app/src/components/AssessmentReminderCard.tsx
import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "./ui/Text";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { theme } from "../theme";
import { useAssessment, isAssessmentComplete } from "../hooks/useAssessment";

// Card não-bloqueante: aparece enquanto a avaliação física não foi concluída.
export function AssessmentReminderCard() {
  const { data: assessment } = useAssessment();
  if (isAssessmentComplete(assessment)) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => router.push("/assessment")}
    >
      <Ionicons name="clipboard-outline" size={28} color={theme.colors.primary} />
      <View style={styles.body}>
        <Text style={styles.title}>Complete sua avaliação física</Text>
        <Text style={styles.sub}>Leva 1 minuto e libera suas métricas e calorias estimadas.</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={theme.colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    gap: theme.spacing.md,
  },
  body: { flex: 1 },
  title: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  sub: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, marginTop: 2 },
});
