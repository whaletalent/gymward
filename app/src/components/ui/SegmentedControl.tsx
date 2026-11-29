import React, { useEffect, useRef, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { DUR, EASE_OUT, TEXT_COLOR_TRANSITION } from "../../theme/motion";

interface SegmentedControlProps {
  options: string[];
  value: number;
  onChange: (index: number) => void;
}

const PAD = 5;

export function SegmentedControl({
  options,
  value,
  onChange,
}: SegmentedControlProps) {
  const reduced = useReducedMotion();
  const [segW, setSegW] = useState(0);
  const x = useSharedValue(0);

  const prev = useRef({ value, segW });

  useEffect(() => {
    const to = value * segW;
    const valueChanged = prev.current.value !== value;
    const wasUnselected = prev.current.value < 0;
    prev.current = { value, segW };
    // jump on first layout / width change; animate only when the selection changed
    x.value =
      reduced || segW === 0 || !valueChanged || wasUnselected
        ? to
        : withTiming(to, { duration: DUR.thumb, easing: EASE_OUT });
  }, [value, segW, reduced, x]);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
  }));

  const onLayout = (e: LayoutChangeEvent) =>
    setSegW(
      (e.nativeEvent.layout.width - PAD * 2) / Math.max(options.length, 1),
    );

  return (
    <View style={styles.track} onLayout={onLayout} accessibilityRole="tablist">
      {segW > 0 && value >= 0 ? (
        <Animated.View style={[styles.thumb, { width: segW }, thumbStyle]} />
      ) : null}
      {options.map((label, i) => {
        const active = i === value;
        return (
          <PressableScale
            key={i}
            haptic={active ? "none" : "select"}
            style={styles.segment}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => {
              if (!active) onChange(i);
            }}
          >
            <Animated.Text
              style={[
                styles.label,
                {
                  color: active ? theme.colors.onAccent : theme.colors.chipText,
                },
                reduced ? null : TEXT_COLOR_TRANSITION,
              ]}
              numberOfLines={1}
            >
              {label}
            </Animated.Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    padding: PAD,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
  },
  thumb: {
    position: "absolute",
    top: PAD,
    bottom: PAD,
    left: PAD,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.text,
  },
  segment: {
    flex: 1,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { fontFamily: theme.fonts.bodySemiBold, fontSize: 14 },
});
