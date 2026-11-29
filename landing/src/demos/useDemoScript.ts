import { useEffect, useRef, useState, type RefObject } from "react";

export type DemoStep<S extends string> = {
  readonly id: S;
  readonly ms: number;
};

export type DemoScriptOptions = {
  /** Restart from the first step after the last one (default true). */
  loop?: boolean;
  /** Extra hold on the last step before looping (default 1500 ms). */
  loopPauseMs?: number;
};

export type DemoScript<S extends string> = {
  step: S;
  index: number;
  /** True while the script is running (in view, tab visible, motion allowed). Gate free-running animations on it. */
  active: boolean;
  /** Attach to the demo root. Typed as a div ref so it fits <div>, <section>, <span>… */
  ref: RefObject<HTMLDivElement | null>;
};

const VISIBLE_RATIO = 0.4;
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function readReduced(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function")
    return false;
  return window.matchMedia(REDUCE_QUERY).matches;
}

export function useReducedMotionMedia(): boolean {
  const [reduced, setReduced] = useState(readReduced);
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    )
      return;
    const mql = window.matchMedia(REDUCE_QUERY);
    const onChange = () => setReduced(mql.matches);
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

/**
 * Timeline for a scripted demo. Runs only while the root is ≥ 40 % in view and the tab is visible;
 * pausing keeps the time left on the current step. Reduced motion: the last step, frozen.
 */
export function useDemoScript<S extends string>(
  steps: readonly DemoStep<S>[],
  opts: DemoScriptOptions = {},
): DemoScript<S> {
  const { loop = true, loopPauseMs = 1500 } = opts;
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionMedia();
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  // Time left on the current step when it was paused; null = full duration.
  const remaining = useRef<number | null>(null);
  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  const count = steps.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        if (e)
          setInView(
            !!e.isIntersecting &&
              (e.intersectionRatio ?? 0) >= VISIBLE_RATIO - 0.01,
          );
      },
      { threshold: [0, VISIBLE_RATIO] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const active = inView && pageVisible && !reduced && count > 1;

  useEffect(() => {
    if (!active) return;
    const last = index >= count - 1;
    if (last && !loop) return;
    const full = (stepsRef.current[index]?.ms ?? 0) + (last ? loopPauseMs : 0);
    const wait = remaining.current ?? full;
    const start = Date.now();
    let fired = false;
    const t = setTimeout(() => {
      fired = true;
      remaining.current = null;
      setIndex((i) => (i + 1) % count);
    }, wait);
    return () => {
      clearTimeout(t);
      if (!fired) remaining.current = Math.max(0, wait - (Date.now() - start));
    };
  }, [active, index, count, loop, loopPauseMs]);

  const shown = reduced ? count - 1 : Math.min(index, count - 1);
  return { step: steps[shown]?.id as S, index: shown, active, ref };
}
