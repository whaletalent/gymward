import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Icon } from "./Icon";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { DUR, EASE_OUT, COLOR_TRANSITION } from "../../theme/motion";

interface CheckboxProps {
  checked: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
}

export function Checkbox({ checked, onChange, disabled }: CheckboxProps) {
  const c = theme.colors;
  const reduced = useReducedMotion();
  const p = useSharedValue(checked ? 1 : 0);
  const s = useSharedValue(checked ? 1 : 0.6);

  React.useEffect(() => {
    p.value = withTiming(checked ? 1 : 0, { duration: 150, easing: EASE_OUT });
    s.value = withTiming(checked ? 1 : 0.6, {
      duration: DUR.thumb,
      easing: EASE_OUT,
    });
  }, [checked, p, s]);

  const iconStyle = useAnimatedStyle(() =>
    reduced
      ? { opacity: p.value }
      : { opacity: p.value, transform: [{ scale: s.value }] },
  );

  const borderColor = checked
    ? c.green
    : disabled
      ? c.borderStrong
      : c.checkOff;

  const box = (
    <Animated.View
      style={[
        styles.box,
        {
          backgroundColor: checked ? c.green : c.greenClear,
          borderColor,
        },
        COLOR_TRANSITION,
      ]}
    >
      <Animated.View style={iconStyle}>
        <Icon name="check" size={16} strokeWidth={3} color={c.onAccent} />
      </Animated.View>
    </Animated.View>
  );

  // Display-only: no handler, so let a parent tappable row receive the tap.
  if (!onChange) {
    return (
      <View
        pointerEvents="none"
        accessibilityRole="checkbox"
        accessibilityState={{ checked, disabled: !!disabled }}
      >
        {box}
      </View>
    );
  }

  return (
    <PressableScale
      haptic="select"
      hitSlop={{ top: 9, bottom: 9, left: 9, right: 9 }}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
    >
      {box}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 26,
    height: 26,
    borderRadius: theme.radius.box,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
