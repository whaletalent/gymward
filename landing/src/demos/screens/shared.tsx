// Pieces shared by the screen demos: tab bar, rest screen, PR toast, workout visuals.
import { asset } from "../../lib/asset";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { Icon, type IconName } from "../ui/Icon";
import { useI18n } from "../../i18n/I18n";
import type { Dict } from "../../i18n/en";
import { demoExercises, demoWorkouts } from "../data";
import "./screens.css";

/** i18n plus the demo exercises / A-B-C workouts in the current language. */
export function useDemoI18n() {
  const i18n = useI18n();
  const { t } = i18n;
  const data = useMemo(
    () => ({ exercises: demoExercises(t), workouts: demoWorkouts(t) }),
    [t],
  );
  return { ...i18n, ...data };
}

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
/** Entrance: ≤ 400 ms, ≤ 12 px. Instant under reduced motion. */
export const enter = (reduced: boolean, delay = 0, y = 8) =>
  reduced
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.34, ease: EASE_OUT, delay },
      };

/** popIn: fade + scale from 0.94 (never from 0), ≤ 400 ms. Instant under reduced motion. */
export const pop = (reduced: boolean, delay = 0) =>
  reduced
    ? { initial: false as const }
    : {
        initial: { opacity: 0, scale: 0.94 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.4, ease: EASE_OUT, delay },
      };

/** Shown/hidden by a script step: rise (y) or pop (scale) in, same move back out when the loop restarts. */
export const reveal = (
  shown: boolean,
  reduced: boolean,
  kind: "rise" | "pop" = "rise",
  delay = 0,
) => ({
  initial: false as const,
  animate: shown
    ? { opacity: 1, y: 0, scale: 1 }
    : kind === "rise"
      ? { opacity: 0, y: 10, scale: 1 }
      : { opacity: 0, y: 0, scale: 0.94 },
  transition: reduced
    ? { duration: 0 }
    : { duration: shown ? 0.4 : 0.2, ease: EASE_OUT, delay: shown ? delay : 0 },
});

/** app workoutVisual(index) illustrations, same order as WORKOUTS colours (blue / coral / sage). */
export const WORKOUT_IMAGES = [
  asset("demo/workouts/workout-blue.jpg"),
  asset("demo/workouts/workout-coral.jpg"),
  asset("demo/workouts/workout-sage.jpg"),
];

export const workoutTitle = (t: Dict, w: { letter: string; name: string }) =>
  t.demo.workoutTitle(w.letter, w.name);

export const fmtClock = (sec: number) =>
  `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

// ---------- FloatingTabBar ----------
const TABS: IconName[] = ["home", "dumbbell", "trophy", "user"];

export function TabBar({ active }: { active: IconName }) {
  return (
    <div className="ds-tabbar">
      {TABS.map((t) => (
        <span
          key={t}
          className="ds-tabbar__btn"
          style={{ background: t === active ? "var(--green)" : "var(--text)" }}
        >
          <Icon name={t} size={22} />
        </span>
      ))}
    </div>
  );
}

// ---------- RestScreen ----------
const VIEW = 290;
const R = 128;
const CIRC = 2 * Math.PI * R;

export type RestViewProps = {
  totalSec: number;
  /** Seconds left when the view appears, and where the countdown stops. */
  fromSec: number;
  toSec: number;
  /** Real time the countdown takes (linear). */
  runMs: number;
  /** Countdown runs only while true (demo in view); it pauses, not restarts, when false. */
  playing: boolean;
  reduced: boolean;
  nextLabel: string;
  nextImage: string;
};

export function RestView({
  totalSec,
  fromSec,
  toSec,
  runMs,
  playing,
  reduced,
  nextLabel,
  nextImage,
}: RestViewProps) {
  const { t } = useI18n();
  const [sec, setSec] = useState(reduced ? toSec : fromSec);
  const ring = useRef<SVGCircleElement>(null);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const offset = (v: number) => CIRC * (1 - v / totalSec);

  useEffect(() => {
    if (reduced) {
      setSec(toSec);
      ring.current?.setAttribute("stroke-dashoffset", String(offset(toSec)));
      return;
    }
    const c = animate(fromSec, toSec, {
      duration: runMs / 1000,
      ease: "linear",
      onUpdate: (v) => {
        setSec(Math.ceil(v));
        ring.current?.setAttribute("stroke-dashoffset", String(offset(v)));
      },
    });
    c.pause();
    controls.current = c;
    return () => c.stop();
  }, [reduced, fromSec, toSec, runMs, totalSec]);

  useEffect(() => {
    const c = controls.current;
    if (!c || reduced) return;
    if (playing) c.play();
    else c.pause();
  }, [playing, reduced]);

  return (
    <div className="ds-rest">
      <span className="ds-rest__label">{t.demo.rest.label}</span>
      <div className="ds-rest__ring">
        <svg
          width={VIEW}
          height={VIEW}
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          className="ds-rest__svg"
        >
          <circle
            cx={VIEW / 2}
            cy={VIEW / 2}
            r={R}
            fill="none"
            stroke="var(--elevated)"
            strokeWidth={22}
          />
          <circle
            ref={ring}
            cx={VIEW / 2}
            cy={VIEW / 2}
            r={R}
            fill="none"
            stroke="var(--green)"
            strokeWidth={22}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={offset(reduced ? toSec : fromSec)}
          />
        </svg>
        <div className="ds-rest__center">
          <span className="ds-rest__clock">{fmtClock(sec)}</span>
          <span className="ds-rest__of">
            {t.demo.rest.of(fmtClock(totalSec))}
          </span>
        </div>
      </div>
      <div className="ds-rest__next">
        <img
          className="ds-rest__thumb"
          src={nextImage}
          alt=""
          draggable={false}
        />
        <span className="ds-rest__texts">
          <span className="ds-rest__caption">{t.demo.rest.upNext}</span>
          <span className="ds-rest__nextlabel">{nextLabel}</span>
        </span>
      </div>
      <div className="ds-rest__footer">
        <span className="ds-rest__skip">{t.demo.rest.skip}</span>
      </div>
    </div>
  );
}

// ---------- Toast (PR) ----------
export function PrToast({
  visible,
  reduced,
  title,
  message,
}: {
  visible: boolean;
  reduced: boolean;
  title: string;
  message: string;
}) {
  return (
    <AnimatePresence initial={!reduced}>
      {visible ? (
        <motion.div
          key="toast"
          className="ds-toast"
          initial={reduced ? false : { y: -140, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0 } }
              : {
                  y: -140,
                  opacity: 0,
                  transition: { duration: 0.25, ease: EASE_OUT },
                }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { type: "spring", visualDuration: 0.4, bounce: 0.18 }
          }
        >
          <span className="ds-toast__badge">
            <Icon name="trophy" size={22} color="var(--yellow)" />
          </span>
          <span className="ds-toast__texts">
            <span className="ds-toast__title">{title}</span>
            <span className="ds-toast__message">{message}</span>
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
