import type { ImageSourcePropType } from "react-native";
import { theme } from "../theme";

const VISUALS: { color: string; ink: string; image: ImageSourcePropType }[] = [
  {
    color: theme.colors.blue,
    ink: theme.colors.inkBlue,
    image: require("../../assets/images/workout-blue.jpg"),
  },
  {
    color: theme.colors.coral,
    ink: theme.colors.inkCoral,
    image: require("../../assets/images/workout-coral.jpg"),
  },
  {
    color: theme.colors.sage,
    ink: theme.colors.inkSage,
    image: require("../../assets/images/workout-sage.jpg"),
  },
];

export function workoutVisual(index: number) {
  const n = VISUALS.length;
  index = Number.isFinite(index) ? index : 0;
  return VISUALS[((Math.trunc(index) % n) + n) % n];
}
