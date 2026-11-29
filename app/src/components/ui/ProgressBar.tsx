import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { theme } from "../../theme";
import { DUR, EASE_OUT } from "../../theme/motion";

interface ProgressBarProps {
  progress: number;
  trackColor?: string;
  fillColor?: string;
  height?: number;
  animateOnMount?: boolean;
}

const clamp = (n: number) =>
  Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;

export function ProgressBar({
  progress,
  trackColor = theme.colors.elevated,
  fillColor = theme.colors.green,
  height = 10,
  animateOnMount = true,
}: ProgressBarProps) {
  const reduced = useReducedMotion();
  const target = clamp(progress);
  const width = useSharedValue(reduced || !animateOnMount ? target : 0);
  const mounted = useRef(false);

  useEffect(() => {
    if (reduced) {
      width.value = target;
    } else if (!mounted.current && animateOnMount) {
      width.value = withDelay(
        200,
        withTiming(target, { duration: DUR.fill, easing: EASE_OUT }),
      );
    } else {
      width.value = withTiming(target, {
        duration: DUR.state,
        easing: EASE_OUT,
      });
    }
    mounted.current = true;
  }, [target, reduced, animateOnMount, width]);

  // width on an absolutely-positioned leaf (no children): allowed exception, keeps the radius crisp
  const fillStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
  }));

  return (
    <View
      style={[
        styles.track,
        { height, borderRadius: height / 2, backgroundColor: trackColor },
      ]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(target * 100) }}
    >
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: fillColor, borderRadius: height / 2 },
          fillStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: "hidden" },
  fill: { position: "absolute", left: 0, top: 0, bottom: 0 },
});
