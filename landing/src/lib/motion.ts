import { useReducedMotion } from "motion/react";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

export function useReducedMotionPref(): boolean {
  return useReducedMotion() ?? false;
}
