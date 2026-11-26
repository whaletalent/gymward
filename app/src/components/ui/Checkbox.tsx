import React from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import { Icon } from "./Icon";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { DUR, EASE_OUT } from "../../theme/motion";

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
    s.value = withTiming(checked ? 1 : 0.6, { duration: DUR.thumb, easing: EASE_OUT });
  }, [checked, p, s]);

  const iconStyle = useAnimatedStyle(() =>
    reduced ? { opacity: p.value } : { opacity: p.value, transform: [{ scale: s.value }] },
  );

  const borderColor = checked ? c.green : disabled ? c.borderStrong : "#4A524C";

  return (
    <PressableScale
      haptic="select"
      disabled={disabled}
      onPress={() => onChange?.(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
    >
      <Animated.View
        style={{
          ...styles.box,
          ...{
            backgroundColor: checked ? c.green : "transparent",
            borderColor,
            transitionProperty: ["backgroundColor", "borderColor"],
            transitionDuration: `${DUR.state}ms`,
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
          },
        }}
      >
        <Animated.View style={iconStyle}>
          <Icon name="check" size={16} strokeWidth={3} color={c.onAccent} />
        </Animated.View>
      </Animated.View>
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
