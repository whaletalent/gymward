// Linha de pessoa (busca, pedidos enviados): avatar 48, nome, subtítulo e ação opcional à direita.
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { Icon } from "../ui/Icon";
import { PressableScale } from "../ui/PressableScale";
import { Avatar } from "../Avatar";
import { theme } from "../../theme";

interface PersonRowProps {
  avatarUrl?: string | null;
  name: string;
  subtitle: string;
  action?: React.ReactNode;
  onPress?: () => void;
}

// Estilos para o Button em formato de pílula pequena (40px) usado como ação.
export const pillButtonStyle = {
  height: 40,
  paddingHorizontal: 16,
  minWidth: 92,
} as const;
export const pillLabelStyle = { fontSize: 13 } as const;

// Pílula de status não interativa: "Pendente" (contorno, muda) e "Amigos" (verde, com check).
export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "pending" | "friends";
}) {
  const friends = tone === "friends";
  return (
    <View
      style={[styles.pill, friends ? styles.pillFriends : styles.pillPending]}
    >
      {friends ? (
        <Icon
          name="check"
          size={14}
          color={theme.colors.green}
          strokeWidth={3}
        />
      ) : null}
      <Text
        variant="display"
        style={[
          styles.pillText,
          { color: friends ? theme.colors.green : theme.colors.textSecondary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export function PersonRow({
  avatarUrl,
  name,
  subtitle,
  action,
  onPress,
}: PersonRowProps) {
  return (
    <View style={styles.row}>
      <PressableScale
        variant="card"
        style={styles.info}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole="button"
        accessibilityLabel={`${name}, ${subtitle}`}
      >
        <Avatar uri={avatarUrl} name={name} size={48} />
        <View style={styles.texts}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </PressableScale>
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.tile,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  info: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  texts: { flex: 1 },
  name: {
    fontSize: 15,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },
  subtitle: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  action: { flexShrink: 0 },
  pill: {
    height: 40,
    minWidth: 92,
    paddingHorizontal: 16,
    borderRadius: theme.radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  pillPending: { borderWidth: 1, borderColor: theme.colors.borderStrong },
  pillFriends: { backgroundColor: theme.colors.elevated },
  pillText: { fontSize: 13, fontWeight: "600" },
});
