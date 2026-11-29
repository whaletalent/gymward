// Estado de erro/vazio de tela: ícone + título + mensagem opcional + "Tentar de novo" (ghost) quando há retry.
import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { theme } from "../../theme";
import { Text } from "./Text";
import { Icon, IconName } from "./Icon";
import { Button } from "./Button";

interface ErrorStateProps {
  title: string;
  message?: string;
  onRetry?: () => void;
  /** Refetch em andamento: troca o botão por um spinner. */
  retrying?: boolean;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
}

export function ErrorState({
  title,
  message,
  onRetry,
  retrying,
  icon = "close",
  style,
}: ErrorStateProps) {
  return (
    <View style={[styles.wrap, style]} accessibilityRole="alert">
      <View style={styles.iconWrap}>
        <Icon
          name={icon}
          size={28}
          color={theme.colors.textSecondary}
          strokeWidth={2}
        />
      </View>
      <Text variant="display" style={styles.title}>
        {title}
      </Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {onRetry && retrying ? (
        <ActivityIndicator color={theme.colors.green} style={styles.retry} />
      ) : onRetry ? (
        <Button
          title="Tentar de novo"
          variant="ghost"
          onPress={onRetry}
          style={styles.retry}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 10,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.text,
    textAlign: "center",
  },
  message: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
  retry: { marginTop: 8 },
});
