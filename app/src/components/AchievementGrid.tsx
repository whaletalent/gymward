import React from "react";
import { View, StyleSheet, Modal, Pressable, ActivityIndicator, StyleProp, ViewStyle } from "react-native";
import { Text } from "./ui/Text";
import { Icon } from "./ui/Icon";
import { PressableScale } from "./ui/PressableScale";
import { theme } from "../theme";
import { Achievement } from "../types";
import { useAchievementsCatalog, useUnlockedAchievementIds } from "../hooks/useAchievements";

export const TIER_COLOR: Record<Achievement["tier"], string> = {
  bronze: theme.colors.tierBronze,
  silver: theme.colors.tierSilver,
  gold: theme.colors.tierGold,
  platinum: theme.colors.tierPlatinum,
};

const TIER_LABEL: Record<Achievement["tier"], string> = {
  bronze: "BRONZE",
  silver: "PRATA",
  gold: "OURO",
  platinum: "PLATINA",
};

const COLUMNS = 4;

// Ladrilho de conquista: borda na cor do tier e emoji do banco quando desbloqueada; cadeado esmaecido quando não.
export function AchievementTile({
  achievement,
  unlocked,
  onPress,
  style,
}: {
  achievement: Achievement;
  unlocked: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <PressableScale
      variant="card"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${achievement.name}${unlocked ? "" : ", bloqueada"}`}
      style={[
        styles.tile,
        unlocked ? { borderColor: TIER_COLOR[achievement.tier] } : styles.tileLocked,
        style,
      ]}
    >
      {unlocked ? (
        <Text style={styles.emoji}>{achievement.icon}</Text>
      ) : (
        <Icon name="lock" size={20} color={theme.colors.textSecondary} strokeWidth={2} />
      )}
      <Text style={[styles.tileName, !unlocked && styles.tileNameLocked]} numberOfLines={2}>
        {achievement.name}
      </Text>
    </PressableScale>
  );
}

// Detalhe ao tocar: nome, tier + XP, descrição e meta (se bloqueada).
export function AchievementDetailModal({
  achievement,
  unlocked,
  onClose,
}: {
  achievement: Achievement | null;
  unlocked: boolean;
  onClose: () => void;
}) {
  return (
    <Modal visible={!!achievement} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalBg} onPress={onClose}>
        {achievement && (
          <Pressable style={[styles.modalCard, { borderColor: TIER_COLOR[achievement.tier] }]}>
            {unlocked ? (
              <Text style={styles.modalIcon}>{achievement.icon}</Text>
            ) : (
              <View style={styles.modalLock}>
                <Icon name="lock" size={40} color={theme.colors.textSecondary} strokeWidth={2} />
              </View>
            )}
            <Text variant="display" style={styles.modalName}>{achievement.name}</Text>
            <Text variant="display" style={[styles.modalTier, { color: TIER_COLOR[achievement.tier] }]}>
              {TIER_LABEL[achievement.tier]} — {achievement.xpReward} XP
            </Text>
            <Text style={styles.modalDesc}>{achievement.description}</Text>
            {!unlocked && <Text style={styles.modalThreshold}>Meta: {achievement.threshold}</Text>}
          </Pressable>
        )}
      </Pressable>
    </Modal>
  );
}

// Grade completa (rota "Ver todas"): 4 por linha, toque abre o detalhe.
export function AchievementGrid({ userId }: { userId?: string }) {
  const { data: catalog, isLoading: loadingCatalog } = useAchievementsCatalog();
  const { data: unlockedIds } = useUnlockedAchievementIds(userId);
  const [selected, setSelected] = React.useState<Achievement | null>(null);

  if (loadingCatalog || !catalog) {
    return <ActivityIndicator color={theme.colors.primary} />;
  }

  const rows: Achievement[][] = [];
  for (let i = 0; i < catalog.length; i += COLUMNS) rows.push(catalog.slice(i, i + COLUMNS));

  return (
    <View style={styles.grid}>
      {rows.map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((ach) => (
            <AchievementTile
              key={ach.id}
              achievement={ach}
              unlocked={unlockedIds?.has(ach.id) ?? false}
              onPress={() => setSelected(ach)}
              style={styles.cell}
            />
          ))}
          {Array.from({ length: COLUMNS - row.length }, (_, k) => (
            <View key={`pad-${k}`} style={styles.cell} />
          ))}
        </View>
      ))}
      <AchievementDetailModal
        achievement={selected}
        unlocked={selected ? unlockedIds?.has(selected.id) ?? false : false}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 8 },
  row: { flexDirection: "row", gap: 8 },
  cell: { flex: 1 },
  tile: {
    height: 74,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingHorizontal: 4,
  },
  tileLocked: { borderColor: theme.colors.surface, opacity: 0.45 },
  emoji: { fontSize: 20, lineHeight: 24 },
  tileName: { fontSize: 11, lineHeight: 13, fontWeight: "600", color: theme.colors.text, textAlign: "center" },
  tileNameLocked: { color: theme.colors.textSecondary },
  modalBg: {
    flex: 1,
    backgroundColor: theme.colors.scrim,
    alignItems: "center",
    justifyContent: "center",
    padding: theme.spacing.xl,
  },
  modalCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.card,
    padding: theme.spacing.xl,
    alignItems: "center",
    borderWidth: 2,
    width: "100%",
  },
  modalIcon: { fontSize: 56, lineHeight: 68, marginBottom: theme.spacing.md },
  modalLock: { height: 68, justifyContent: "center", marginBottom: theme.spacing.md },
  modalName: { fontSize: 24, fontWeight: "700", color: theme.colors.text, textAlign: "center" },
  modalTier: { fontSize: 14, fontWeight: "700", letterSpacing: 1, marginVertical: theme.spacing.sm },
  modalDesc: { fontSize: 15, color: theme.colors.textSecondary, textAlign: "center", marginBottom: theme.spacing.sm },
  modalThreshold: { fontSize: 13, color: theme.colors.textMuted },
});
