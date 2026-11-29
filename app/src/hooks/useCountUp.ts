// Contagem 0 → target em passos (ease-out cúbico), começando após delayMs.
// Reduced motion ou target 0: valor final direto, sem timers. setState a cada ~30ms é intencional.
import { useEffect, useState } from "react";
import { useReducedMotion } from "react-native-reanimated";

interface CountUpOptions {
  steps?: number;
  durationMs?: number;
  delayMs?: number;
}

export function useCountUp(
  target: number,
  { steps = 20, durationMs = 600, delayMs = 300 }: CountUpOptions = {},
) {
  const reduced = useReducedMotion();
  const skip = reduced || target === 0;
  const [value, setValue] = useState(skip ? target : 0);

  useEffect(() => {
    if (skip) {
      setValue(target);
      return;
    }
    setValue(0);
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      let step = 0;
      interval = setInterval(() => {
        step += 1;
        if (step >= steps) {
          setValue(target);
          clearInterval(interval);
          return;
        }
        const t = step / steps;
        setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      }, durationMs / steps);
    }, delayMs);
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [target, skip, steps, durationMs, delayMs]);

  return skip ? target : value;
}
