import React, { useEffect, useRef, useState } from "react";
import { LayoutChangeEvent, Pressable, StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import { Text } from "./Text";
import { theme } from "../../theme";
import { DUR, EASE_OUT } from "../../theme/motion";
import { select } from "../../utils/haptics";

interface SegmentedControlProps {
  options: string[];
  value: number;
  onChange: (index: number) => void;
}

const PAD = 4;

export function SegmentedControl({ options, value, onChange }: SegmentedControlProps) {
  const reduced = useReducedMotion();
  const [segW, setSegW] = useState(0);
  const x = useSharedValue(0);

  const prev = useRef({ value, segW });

  useEffect(() => {
    const to = value * segW;
    const valueChanged = prev.current.value !== value;
    prev.current = { value, segW };
    // jump on first layout / width change; animate only when the selection changed
    x.value = reduced || segW === 0 || !valueChanged ? to : withTiming(to, { duration: DUR.thumb, easing: EASE_OUT });
  }, [value, segW, reduced, x]);

  const thumbStyle = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  const onLayout = (e: LayoutChangeEvent) =>
    setSegW((e.nativeEvent.layout.width - PAD * 2) / Math.max(options.length, 1));

  return (
    <View style={styles.track} onLayout={onLayout} accessibilityRole="tablist">
      {segW > 0 ? <Animated.View style={[styles.thumb, { width: segW }, thumbStyle]} /> : null}
      {options.map((label, i) => {
        const active = i === value;
        return (
          <Pressable
            key={i}
            style={styles.segment}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => {
              if (active) return;
              select();
              onChange(i);
            }}
          >
            <Text
              variant="display"
              style={[styles.label, { color: active ? theme.colors.onAccent : theme.colors.textSecondary }]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </Pressable>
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
    backgroundColor: theme.colors.elevated,
  },
  thumb: {
    position: "absolute",
    top: PAD,
    bottom: PAD,
    left: PAD,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.green,
  },
  segment: { flex: 1, height: 40, alignItems: "center", justifyContent: "center" },
  label: { fontSize: 14, fontWeight: "700" },
});
