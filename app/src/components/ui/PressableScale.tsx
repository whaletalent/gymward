import React from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
  GestureResponderEvent,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  useReducedMotion,
} from "react-native-reanimated";
import { DUR, EASE_OUT } from "../../theme/motion";
import { tapLight, select } from "../../utils/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface PressableScaleProps extends Omit<PressableProps, "style"> {
  variant?: "button" | "card";
  haptic?: "light" | "select" | "none";
  style?: StyleProp<ViewStyle>;
}

const SCALE = { button: 0.97, card: 0.985 } as const;

export function PressableScale({
  variant = "button",
  haptic = "none",
  disabled,
  style,
  onPress,
  onPressIn,
  onPressOut,
  children,
  ...rest
}: PressableScaleProps) {
  const pressed = useSharedValue(0);
  const reduced = useReducedMotion();
  const target = SCALE[variant];

  const animatedStyle = useAnimatedStyle(() => {
    const p = pressed.value;
    if (reduced) return { opacity: 1 - 0.15 * p };
    return { transform: [{ scale: 1 + (target - 1) * p }] };
  });

  const animate = (to: 0 | 1) => {
    if (disabled && to === 1) return;
    pressed.value = withTiming(to, { duration: DUR.press, easing: EASE_OUT });
  };

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      onPressIn={(e: GestureResponderEvent) => {
        animate(1);
        onPressIn?.(e);
      }}
      onPressOut={(e: GestureResponderEvent) => {
        animate(0);
        onPressOut?.(e);
      }}
      onPress={(e: GestureResponderEvent) => {
        if (haptic === "light") tapLight();
        else if (haptic === "select") select();
        onPress?.(e);
      }}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
