// Prévia de conquistas no perfil: "CONQUISTAS u / t", "Ver todas" e 4 ladrilhos (desbloqueadas primeiro).
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { PressableScale } from "../ui/PressableScale";
import { AchievementDetailModal, AchievementTile } from "../AchievementGrid";
import { useAchievementsCatalog, useUnlockedAchievementIds } from "../../hooks/useAchievements";
import { theme } from "../../theme";
import type { Achievement } from "../../types";

export interface AchievementsRowItem {
  achievement: Achievement;
  unlocked: boolean;
}

interface AchievementsRowProps {
  unlocked: number;
  total: number;
  items: AchievementsRowItem[];
  onSeeAll: () => void;
  onPressItem: (item: AchievementsRowItem) => void;
}

const PREVIEW = 4;

export function AchievementsRow({ unlocked, total, items, onSeeAll, onPressItem }: AchievementsRowProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          CONQUISTAS <Text variant="display" tabular style={styles.count}>{unlocked} / {total}</Text>
        </Text>
        <PressableScale onPress={onSeeAll} hitSlop={10} accessibilityRole="button" accessibilityLabel="Ver todas as conquistas">
          <Text style={styles.link}>Ver todas</Text>
        </PressableScale>
      </View>
      <View style={styles.row}>
        {items.map((item) => (
          <AchievementTile
            key={item.achievement.id}
            achievement={item.achievement}
            unlocked={item.unlocked}
            onPress={() => onPressItem(item)}
            style={styles.cell}
          />
        ))}
        {Array.from({ length: Math.max(0, PREVIEW - items.length) }, (_, k) => (
          <View key={`pad-${k}`} style={styles.cell} />
        ))}
      </View>
    </View>
  );
}

// Container usado pelo Perfil e pelo perfil de amigo: dados (catálogo + desbloqueadas do usuário),
// prévia de 4 e o modal de detalhe. Até o catálogo chegar não renderiza nada.
export function ProfileAchievements({ userId, onSeeAll }: { userId?: string; onSeeAll: () => void }) {
  const { data: catalog } = useAchievementsCatalog();
  const { data: unlockedIds } = useUnlockedAchievementIds(userId);
  const [selected, setSelected] = useState<AchievementsRowItem | null>(null);

  if (!catalog) return null;

  const all = catalog.map((achievement) => ({ achievement, unlocked: unlockedIds?.has(achievement.id) ?? false }));
  const items = [...all.filter((i) => i.unlocked), ...all.filter((i) => !i.unlocked)].slice(0, PREVIEW);

  return (
    <>
      <AchievementsRow
        unlocked={unlockedIds?.size ?? 0}
        total={catalog.length}
        items={items}
        onSeeAll={onSeeAll}
        onPressItem={setSelected}
      />
      <AchievementDetailModal
        achievement={selected?.achievement ?? null}
        unlocked={selected?.unlocked ?? false}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  title: { fontSize: 13, fontWeight: "600", letterSpacing: 1.8, color: theme.colors.textSecondary },
  count: { fontSize: 13, fontWeight: "600", letterSpacing: 1.8, color: theme.colors.text },
  link: { fontSize: 14, fontWeight: "700", color: theme.colors.green },
  row: { flexDirection: "row", gap: 8 },
  cell: { flex: 1 },
});
