import React from "react";
import {
  View,
  StyleSheet,
  Modal,
  Pressable,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
} from "react-native";
import { Text } from "./ui/Text";
import { AchievementBadge, achievementColor } from "./ui/AchievementBadge";
import { PressableScale } from "./ui/PressableScale";
import { theme } from "../theme";
import { useTranslation } from "react-i18next";
import { achievementText, catalogLabel } from "../i18n/labels";
import { formatNumber, toUpper } from "../i18n/format";
import { Achievement } from "../types";
import {
  useAchievementsCatalog,
  useUnlockedAchievementIds,
} from "../hooks/useAchievements";

export const TIER_COLOR: Record<Achievement["tier"], string> = {
  bronze: theme.colors.tierBronze,
  silver: theme.colors.tierSilver,
  gold: theme.colors.tierGold,
  platinum: theme.colors.tierPlatinum,
};

const COLUMNS = 4;

// Ladrilho de conquista: pílula com o nome na cor da categoria e a medalha (metal = tier) pendurada nela.
// Bloqueada: tudo em cinza.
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
  const { t } = useTranslation("profile");
  const name = achievementText(achievement.id, "name", achievement.name);
  return (
    <PressableScale
      variant="card"
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        unlocked ? name : t("achievements.lockedA11y", { name })
      }
      style={[styles.tile, style]}
    >
      {/* Pílula com o nome (cor da categoria) e a medalha pendurada nela pela fita. */}
      <View
        style={[
          styles.pill,
          { backgroundColor: achievementColor(achievement.id, !unlocked) },
        ]}
      >
        <Text
          variant="display"
          style={[styles.tileName, !unlocked && styles.tileNameLocked]}
          numberOfLines={2}
        >
          {name}
        </Text>
      </View>
      <View style={styles.medal}>
        <AchievementBadge
          id={achievement.id}
          tier={achievement.tier}
          locked={!unlocked}
          size={54}
          hanging
        />
      </View>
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
  const { t } = useTranslation("profile");
  return (
    <Modal
      visible={!!achievement}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalBg} onPress={onClose}>
        {achievement && (
          <Pressable
            style={[
              styles.modalCard,
              { borderColor: TIER_COLOR[achievement.tier] },
            ]}
          >
            <View style={styles.modalBadge}>
              <AchievementBadge
                id={achievement.id}
                tier={achievement.tier}
                locked={!unlocked}
                size={72}
              />
            </View>
            <Text variant="display" style={styles.modalName}>
              {achievementText(achievement.id, "name", achievement.name)}
            </Text>
            <Text
              variant="display"
              style={[
                styles.modalTier,
                { color: TIER_COLOR[achievement.tier] },
              ]}
            >
              {t("achievements.tierXp", {
                tier: toUpper(catalogLabel("tier", achievement.tier)),
                xp: formatNumber(achievement.xpReward),
              })}
            </Text>
            <Text style={styles.modalDesc}>
              {achievementText(
                achievement.id,
                "description",
                achievement.description,
              )}
            </Text>
            {!unlocked && (
              <Text style={styles.modalThreshold}>
                {t("achievements.goal", {
                  value: formatNumber(achievement.threshold),
                })}
              </Text>
            )}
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
    return <ActivityIndicator color={theme.colors.green} />;
  }

  const rows: Achievement[][] = [];
  for (let i = 0; i < catalog.length; i += COLUMNS)
    rows.push(catalog.slice(i, i + COLUMNS));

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
        unlocked={selected ? (unlockedIds?.has(selected.id) ?? false) : false}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 8 },
  row: { flexDirection: "row", gap: 8 },
  cell: { flex: 1 },
  tile: { alignItems: "center" },
  // Altura fixa de 2 linhas: medalhas alinhadas com nomes de 1 ou 2 linhas.
  pill: {
    alignSelf: "stretch",
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  tileName: {
    fontSize: 11,
    lineHeight: 13,
    fontWeight: "600",
    color: theme.colors.onAccent,
    textAlign: "center",
  },
  tileNameLocked: { color: theme.colors.textSecondary },
  // A fita começa escondida sob a pílula.
  medal: { marginTop: -4 },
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
  modalBadge: { marginBottom: theme.spacing.md },
  modalName: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    textAlign: "center",
  },
  modalTier: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
    marginVertical: theme.spacing.sm,
  },
  modalDesc: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  modalThreshold: { fontSize: 13, color: theme.colors.textMuted },
});
