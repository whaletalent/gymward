// Cabeçalho de perfil: avatar 84 (com selo de câmera quando editável), nome e subtítulo.
// tone="plain" (Perfil próprio, direto no fundo) ou "blue" (perfil de amigo, cartão azul com ação abaixo).
import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { Icon } from "../ui/Icon";
import { PressableScale } from "../ui/PressableScale";
import { AccentCard } from "../ui/AccentCard";
import { Avatar } from "../Avatar";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";

interface ProfileHeaderProps {
  avatarUrl?: string | null;
  name: string;
  subtitle?: string | null;
  onAvatarPress?: () => void;
  avatarBusy?: boolean;
  onNameLongPress?: () => void;
  action?: React.ReactNode;
  tone?: "plain" | "blue";
}

const AVATAR = 84;

export function ProfileHeader({
  avatarUrl,
  name,
  subtitle,
  onAvatarPress,
  avatarBusy,
  onNameLongPress,
  action,
  tone = "plain",
}: ProfileHeaderProps) {
  const { t } = useTranslation("profile");
  const blue = tone === "blue";

  const avatar = (
    <View>
      <Avatar uri={avatarUrl} name={name || "?"} size={AVATAR} />
      {avatarBusy ? (
        <View style={styles.avatarOverlay}>
          <ActivityIndicator color={theme.colors.text} />
        </View>
      ) : null}
      {onAvatarPress ? (
        <View style={styles.badge}>
          <Icon
            name="camera"
            size={14}
            color={theme.colors.onAccent}
            strokeWidth={2.4}
          />
        </View>
      ) : null}
    </View>
  );

  const nameText = (
    <Text
      variant="display"
      accessibilityRole="header"
      style={[styles.name, blue ? styles.nameBlue : null]}
      numberOfLines={1}
    >
      {name}
    </Text>
  );

  const row = (
    <View style={styles.row}>
      {onAvatarPress ? (
        <PressableScale
          onPress={onAvatarPress}
          disabled={avatarBusy}
          accessibilityRole="button"
          accessibilityLabel={t("header.changePhoto")}
        >
          {avatar}
        </PressableScale>
      ) : (
        avatar
      )}
      <View style={styles.texts}>
        {onNameLongPress ? (
          <Pressable onLongPress={onNameLongPress} delayLongPress={600}>
            {nameText}
          </Pressable>
        ) : (
          nameText
        )}
        {subtitle ? (
          <Text
            style={[styles.subtitle, blue ? styles.subtitleBlue : null]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );

  if (!blue) return row;

  return (
    <AccentCard color={theme.colors.blue} radius={32} style={styles.card}>
      {row}
      {action}
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18, gap: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 14 },
  texts: { flex: 1, gap: 2 },
  name: { fontSize: 24, fontWeight: "700", color: theme.colors.text },
  nameBlue: { fontSize: 22, color: theme.colors.onAccent },
  subtitle: { fontSize: 14, color: theme.colors.textSecondary },
  subtitleBlue: { fontWeight: "600", color: theme.colors.inkBlue },
  avatarOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: AVATAR,
    height: AVATAR,
    borderRadius: AVATAR / 2,
    backgroundColor: theme.colors.scrimSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: theme.colors.ground,
    backgroundColor: theme.colors.green,
    alignItems: "center",
    justifyContent: "center",
  },
});
