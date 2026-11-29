import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from "react-native";
import { Text } from "./Text";
import { Icon, IconName } from "./Icon";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "ghost" | "dark" | "secondary";
  size?: "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  icon?: IconName;
  iconPosition?: "start" | "end";
  accent?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading,
  disabled,
  icon,
  iconPosition = "start",
  accent,
  style,
  labelStyle,
}: ButtonProps) {
  const v = variant === "secondary" ? "ghost" : variant;
  const c = theme.colors;

  let bg: string = c.green;
  let label: string = c.onAccent;
  let border: string | undefined;
  if (v === "ghost") {
    bg = "transparent";
    label = c.text;
    border = c.borderStrong;
  } else if (v === "dark") {
    bg = c.onAccent;
    label = accent ?? c.green;
  }
  if (disabled) {
    bg = c.elevated;
    label = c.textMuted;
    border = undefined;
  }

  const lg = size === "lg";
  return (
    <PressableScale
      variant="button"
      haptic={v === "primary" || v === "dark" ? "light" : "none"}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{
        disabled: !!(disabled || loading),
        busy: !!loading,
      }}
      style={[
        styles.base,
        { height: lg ? 58 : 52, backgroundColor: bg },
        border ? { borderWidth: 1, borderColor: border } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={label} />
      ) : (
        <>
          {icon && iconPosition === "start" ? (
            <Icon name={icon} size={lg ? 20 : 18} color={label} />
          ) : null}
          <Text
            variant="display"
            style={[
              { color: label, fontSize: lg ? 17 : 15, fontWeight: "700" },
              labelStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === "end" ? (
            <Icon name={icon} size={lg ? 20 : 18} color={label} />
          ) : null}
        </>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.pill,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
});
