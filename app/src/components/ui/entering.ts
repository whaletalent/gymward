import { FadeInDown, Keyframe, ReduceMotion } from "react-native-reanimated";
import { DUR, EASE_OUT } from "../../theme/motion";

const stagger = (index: number) => Math.min(Math.max(index, 0), 6) * 50;

// Fade + 10px rise (built-in FadeInDown defaults to 25px).
export const riseIn = (index = 0) =>
  FadeInDown.duration(DUR.enter)
    .easing(EASE_OUT)
    .delay(stagger(index))
    .withInitialValues({ opacity: 0, transform: [{ translateY: 10 }] })
    .reduceMotion(ReduceMotion.System);

// Fade + scale from 0.94 (never from 0). Keyframe so opacity is actually animated (ZoomIn only animates scale).
// Fresh instance per call: .delay() mutates the builder.
export const popIn = (index = 0) =>
  new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.94 }] },
    100: { opacity: 1, transform: [{ scale: 1 }], easing: EASE_OUT },
  })
    .duration(DUR.pop)
    .delay(stagger(index))
    .reduceMotion(ReduceMotion.System);
