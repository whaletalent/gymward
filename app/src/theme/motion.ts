import type { TextStyle, ViewStyle } from "react-native";
import { Easing, cubicBezier } from "react-native-reanimated";
import type { CSSTransitionProperties } from "react-native-reanimated";

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
// CSS-transition form of EASE_OUT (Reanimated CSS rejects Easing.bezier and raw cubic-bezier strings)
export const EASE_OUT_CSS = cubicBezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);
export const EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1);

export const DUR = {
  press: 160,
  state: 200,
  thumb: 240,
  enter: 420,
  pop: 520,
  fill: 900,
} as const;

// Colour cross-fade for Reanimated CSS transitions. Values are type-checked against Reanimated's own
// CSSTransitionProperties; the ViewStyle cast is needed only because expo/types/react-native-web.d.ts
// augments ViewStyle with web-CSS `transition*: string` props that reject Reanimated's number/easing types.
export const COLOR_TRANSITION = {
  transitionProperty: ["backgroundColor", "borderColor"],
  transitionDuration: DUR.state,
  transitionTimingFunction: EASE_OUT_CSS,
} satisfies CSSTransitionProperties as unknown as ViewStyle;

// Opacity cross-fade for Reanimated CSS transitions (same typing note as COLOR_TRANSITION).
export const OPACITY_TRANSITION = {
  transitionProperty: "opacity",
  transitionDuration: DUR.state,
  transitionTimingFunction: EASE_OUT_CSS,
} satisfies CSSTransitionProperties as unknown as ViewStyle;

// Text colour cross-fade for Reanimated CSS transitions (same typing note as COLOR_TRANSITION).
export const TEXT_COLOR_TRANSITION = {
  transitionProperty: "color",
  transitionDuration: DUR.state,
  transitionTimingFunction: EASE_OUT_CSS,
} satisfies CSSTransitionProperties as unknown as TextStyle;
