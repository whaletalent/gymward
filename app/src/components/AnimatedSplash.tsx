// Launch overlay: writes the W bar by bar, holds, then fades to the app once it's ready.
// The native splash is a blank dark ground, so this picks up from it with no jump.
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import * as SplashScreen from "expo-splash-screen";
import { LOGO_W_BARS, LOGO_W_VIEWBOX, type LogoWBar } from "./ui/logoW";
import { theme } from "../theme";

const AnimatedRect = Animated.createAnimatedComponent(Rect);

const EASE = Easing.bezier(0.23, 1, 0.32, 1);
// [start, end] ms of each bar's wipe (same as the web reference).
const TIMING: [number, number][] = [
  [0, 480],
  [312, 792],
  [648, 1032],
  [912, 1392],
];
const WRITE_MS = 1392;
const HOLD_MS = 200;
const FADE_MS = 300;
const SAFETY_MS = 6000;
const PAD = 2; // clip slack so antialiased edges aren't shaved

function WipeClip({
  id,
  bar,
  progress,
}: {
  id: string;
  bar: LogoWBar;
  progress: SharedValue<number>;
}) {
  const top = bar.y0 - PAD;
  const full = bar.y1 - bar.y0 + PAD * 2;
  const animatedProps = useAnimatedProps(() => {
    const h = full * progress.value;
    return { y: bar.dir === "down" ? top : top + full - h, height: h };
  });
  return (
    <ClipPath id={id}>
      <AnimatedRect x={-2} width={375} animatedProps={animatedProps} />
    </ClipPath>
  );
}

type Props = {
  /** App is ready to be shown (fonts + auth bootstrap). */
  ready: boolean;
  /** Called after the fade-out; the parent unmounts the overlay. */
  onFinish: () => void;
};

export function AnimatedSplash({ ready, onFinish }: Props) {
  const { width } = useWindowDimensions();
  const reduced = useReducedMotion();
  const p0 = useSharedValue(reduced ? 1 : 0);
  const p1 = useSharedValue(reduced ? 1 : 0);
  const p2 = useSharedValue(reduced ? 1 : 0);
  const p3 = useSharedValue(reduced ? 1 : 0);
  const progress = [p0, p1, p2, p3];
  const opacity = useSharedValue(1);

  const [written, setWritten] = useState(reduced);
  const [timedOut, setTimedOut] = useState(false);
  const fading = useRef(false);
  const nativeHidden = useRef(false);

  // Write the W once.
  useEffect(() => {
    if (reduced) return;
    progress.forEach((p, i) => {
      const [start, end] = TIMING[i];
      p.value = withDelay(
        start,
        withTiming(1, { duration: end - start, easing: EASE }),
      );
    });
    const t = setTimeout(() => setWritten(true), WRITE_MS + HOLD_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Never block forever.
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), SAFETY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (fading.current || !((written && ready) || timedOut)) return;
    fading.current = true;
    opacity.value = withTiming(
      0,
      { duration: FADE_MS, easing: Easing.out(Easing.quad) },
      (finished) => {
        if (finished) runOnJS(onFinish)();
      },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [written, ready, timedOut]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  // Our first frame is the same dark ground, so the native splash can go now.
  const onLayout = () => {
    if (nativeHidden.current) return;
    nativeHidden.current = true;
    SplashScreen.hideAsync().catch(() => {});
  };

  const size = width * 0.46;
  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, styles.root, style]}
      onLayout={onLayout}
    >
      <Svg width={size} height={(size * 222) / 375} viewBox={LOGO_W_VIEWBOX}>
        <Defs>
          {LOGO_W_BARS.map((bar, i) => (
            <WipeClip
              key={i}
              id={`splash-w-${i}`}
              bar={bar}
              progress={progress[i]}
            />
          ))}
        </Defs>
        {LOGO_W_BARS.map((bar, i) => (
          <G key={i} clipPath={`url(#splash-w-${i})`}>
            <Path d={bar.d} fill={bar.color} />
          </G>
        ))}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.ground,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
});
