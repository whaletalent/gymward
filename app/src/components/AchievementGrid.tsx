import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Modal, Pressable, ActivityIndicator } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";
import { Achievement } from "../types";
import { useAchievementsCatalog, useUnlockedAchievementIds } from "../hooks/useAchievements";

const TIER_BORDER = {
  bronze: theme.colors.tierBronze,
  silver: theme.colors.tierSilver,
  gold: theme.colors.tierGold,
  platinum: theme.colors.tierPlatinum,
};

export function AchievementGrid({ userId }: { userId?: string }) {
  const { data: catalog, isLoading: loadingCatalog } = useAchievementsCatalog();
  const { data: unlockedIds } = useUnlockedAchievementIds(userId);
  const [selected, setSelected] = useState<Achievement | null>(null);

  if (loadingCatalog || !catalog) {
    return <ActivityIndicator color={theme.colors.primary} />;
  }

  const unlockedCount = unlockedIds?.size ?? 0;

  return (
    <View>
      <Text style={styles.header}>
        CONQUISTAS  ({unlockedCount} / {catalog.length})
      </Text>

      <View style={styles.grid}>
        {catalog.map((ach) => {
          const isUnlocked = unlockedIds?.has(ach.id) ?? false;
          return (
            <TouchableOpacity
              key={ach.id}
              style={[
                styles.cell,
                {
                  borderColor: isUnlocked ? TIER_BORDER[ach.tier] : theme.colors.surfaceLight,
                  opacity: isUnlocked ? 1 : 0.4,
                },
              ]}
              onPress={() => setSelected(ach)}
              activeOpacity={0.7}
            >
              <Text style={styles.icon}>{isUnlocked ? ach.icon : "🔒"}</Text>
              <Text style={styles.name} numberOfLines={2}>{ach.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Modal
        visible={!!selected}
        transparent
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <Pressable style={styles.modalBg} onPress={() => setSelected(null)}>
          {selected && (
            <Pressable style={[styles.modalCard, { borderColor: TIER_BORDER[selected.tier] }]}>
              <Text style={styles.modalIcon}>
                {unlockedIds?.has(selected.id) ? selected.icon : "🔒"}
              </Text>
              <Text style={styles.modalName}>{selected.name}</Text>
              <Text style={styles.modalTier}>{selected.tier.toUpperCase()} — {selected.xpReward} XP</Text>
              <Text style={styles.modalDesc}>{selected.description}</Text>
              {!unlockedIds?.has(selected.id) && (
                <Text style={styles.modalThreshold}>Meta: {selected.threshold}</Text>
              )}
            </Pressable>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textMuted,
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  cell: {
    width: "23%",
    aspectRatio: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.xs,
  },
  icon: { fontSize: 28, marginBottom: 4 },
  name: { fontSize: 10, color: theme.colors.textSecondary, textAlign: "center", fontWeight: theme.fontWeight.semibold },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.xl,
  },
  modalCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    alignItems: "center",
    borderWidth: 2,
    width: "100%",
  },
  modalIcon: { fontSize: 56, marginBottom: theme.spacing.md },
  modalName: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text },
  modalTier: { fontSize: theme.fontSize.md, color: theme.colors.primary, fontWeight: theme.fontWeight.bold, marginVertical: theme.spacing.sm },
  modalDesc: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, textAlign: "center", marginBottom: theme.spacing.sm },
  modalThreshold: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, fontStyle: "italic" },
});
