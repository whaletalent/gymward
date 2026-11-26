import { FadeInDown, ReduceMotion, ZoomIn } from "react-native-reanimated";
import { DUR, EASE_OUT } from "../../theme/motion";

const stagger = (index: number) => Math.min(Math.max(index, 0), 6) * 50;

// Fade + 10px rise (built-in FadeInDown defaults to 25px).
export const riseIn = (index = 0) =>
  FadeInDown.duration(DUR.enter)
    .easing(EASE_OUT)
    .delay(stagger(index))
    .withInitialValues({ opacity: 0, transform: [{ translateY: 10 }] })
    .reduceMotion(ReduceMotion.System);

// Fade + scale from 0.94 (never from 0).
export const popIn = (index = 0) =>
  ZoomIn.duration(DUR.pop)
    .easing(EASE_OUT)
    .delay(stagger(index))
    .withInitialValues({ opacity: 0, transform: [{ scale: 0.94 }] })
    .reduceMotion(ReduceMotion.System);
