import React, { useState } from "react";
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import Animated, { useReducedMotion } from "react-native-reanimated";
import { Text } from "./Text";
import { Icon, IconName } from "./Icon";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { COLOR_TRANSITION, OPACITY_TRANSITION } from "../../theme/motion";

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  prefix?: string;
  leftIcon?: IconName;
  shape?: "pill" | "rounded";
  status?: { tone: "ok" | "error" | "muted"; text: string };
}

export function TextField({
  label,
  error,
  containerStyle,
  prefix,
  leftIcon,
  shape = "pill",
  status,
  secureTextEntry,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const rounded = shape === "rounded";
  const isPassword = !!secureTextEntry;
  const borderColor = error
    ? theme.colors.coral
    : focused
      ? theme.colors.green
      : theme.colors.border;

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.wrapper}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.ring,
            rounded ? styles.ringRounded : null,
            { opacity: focused && !error ? 1 : 0 },
            reduced ? null : OPACITY_TRANSITION,
          ]}
        />
        <Animated.View
          style={[
            styles.field,
            rounded ? styles.fieldRounded : null,
            { borderColor },
            reduced ? null : COLOR_TRANSITION,
          ]}
        >
          {leftIcon ? (
            <View style={styles.leftIcon}>
              <Icon
                name={leftIcon}
                size={18}
                color={theme.colors.textSecondary}
                strokeWidth={2}
              />
            </View>
          ) : null}
          {prefix ? <Text style={styles.prefix}>{prefix}</Text> : null}
          <TextInput
            placeholderTextColor={theme.colors.textMuted}
            {...props}
            style={[
              styles.input,
              prefix ? styles.inputWithPrefix : null,
              leftIcon ? styles.inputLeftIcon : null,
              isPassword && styles.inputWithIcon,
              props.style,
            ]}
            secureTextEntry={isPassword ? hidden : false}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
          />
          {isPassword ? (
            <PressableScale
              style={styles.eyeButton}
              onPress={() => setHidden((h) => !h)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityRole="button"
              accessibilityLabel={hidden ? "Mostrar senha" : "Ocultar senha"}
            >
              <Icon
                name={hidden ? "eye" : "eye-off"}
                size={22}
                color={theme.colors.textMuted}
                strokeWidth={1.8}
              />
            </PressableScale>
          ) : null}
        </Animated.View>
      </View>
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : status ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[styles.error, { color: statusColor[status.tone] }]}
        >
          {status.text}
        </Text>
      ) : null}
    </View>
  );
}

const statusColor = {
  ok: theme.colors.green,
  error: theme.colors.coral,
  muted: theme.colors.textSecondary,
} as const;

const styles = StyleSheet.create({
  container: { marginBottom: theme.spacing.md },
  label: {
    color: theme.colors.chipText,
    fontSize: 14,
    fontWeight: theme.fontWeight.semibold,
    marginBottom: 6,
  },
  wrapper: { height: 52 },
  ring: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.greenFocus,
  },
  field: {
    height: 52,
    borderRadius: theme.radius.pill,
    borderWidth: 1.5,
    backgroundColor: theme.colors.surface,
    flexDirection: "row",
    alignItems: "center",
  },
  leftIcon: { marginLeft: 18 },
  prefix: {
    marginLeft: 20,
    color: theme.colors.textMuted,
    fontFamily: theme.fonts.body,
    fontSize: 16,
  },
  input: {
    flex: 1,
    paddingHorizontal: 20,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    fontSize: 16,
  },
  fieldRounded: { borderRadius: 16, borderWidth: 1 },
  ringRounded: { borderRadius: 20 },
  inputWithPrefix: { paddingLeft: 2 },
  inputLeftIcon: { paddingLeft: 10 },
  inputWithIcon: { paddingRight: 52 },
  eyeButton: {
    position: "absolute",
    right: 18,
    height: "100%",
    justifyContent: "center",
  },
  error: {
    color: theme.colors.coral,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.xs + 2,
    marginLeft: 20,
  },
});
