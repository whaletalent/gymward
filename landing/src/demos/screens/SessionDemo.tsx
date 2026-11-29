// Workout session (app/src/app/workout/session.tsx + Session.dc.html): exercise photo, tabs, light sheet with
// the set rows. Ticking a set turns the row green; the app then opens the full-screen rest (RestScreen).
// No XP here: the app only shows XP in the end-of-workout summary.
import { AnimatePresence, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { SetRow } from "../ui/SetRow";
import { exerciseImage } from "../data";
import { EASE_OUT, RestView, useDemoI18n, workoutTitle } from "./shared";

const STEPS = [
  { id: "set1", ms: 1100 },
  { id: "tick1", ms: 900 },
  { id: "tick2", ms: 1000 },
  { id: "restStart", ms: 2600 },
] as const;

export function SessionDemo() {
  const { index, active, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const { t, num, workouts } = useDemoI18n();
  const c = t.demo.session;
  const WORKOUT = workouts[0];
  const EX = WORKOUT.exercises[0]; // Bench press
  const TARGET = EX.sets[0];
  // set1: S1 is the current set · tick1: ✓ pressed, S1 done (green) · tick2: S2 becomes current · restStart: rest.
  const s1Done = index >= 1;
  const currentIdx = index >= 2 ? 1 : 0;
  // Reduced motion keeps the session itself as the still frame (S1 done, S2 current) instead of covering it.
  const resting = index >= 3 && !reduced;

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-session">
          <div className="ds-session__hero">
            <img
              className="ds-session__img"
              src={exerciseImage(EX.externalId)}
              alt=""
              draggable={false}
            />
          </div>

          <div className="ds-session__topbar">
            <span className="ds-session__close">
              <Icon
                name="close"
                size={18}
                strokeWidth={2.4}
                color="var(--text)"
              />
            </span>
            <span className="ds-session__title ds-display">
              <span className="ds-ellipsis">{workoutTitle(t, WORKOUT)}</span>
            </span>
          </div>

          <div className="ds-session__tabs">
            {WORKOUT.exercises.map((e, i) => (
              <span
                key={e.externalId}
                className={`ds-session__tab${i === 0 ? " is-active" : ""}`}
              >
                {e.short}
              </span>
            ))}
          </div>

          <div className="ds-sheet">
            <span className="ds-sheet__handle" />
            <div className="ds-sheet__header">
              <div className="ds-sheet__titles">
                <span className="ds-display ds-sheet__name">{EX.name}</span>
                <span className="ds-sheet__meta">
                  {c.meta(
                    num(EX.sets.length),
                    num(TARGET.reps),
                    num(TARGET.weight),
                    num(EX.restSec),
                  )}
                </span>
              </div>
              <span className="ds-display ds-sheet__counter">
                {c.counter} <b>{num(currentIdx + 1)}</b>/{num(EX.sets.length)}
              </span>
            </div>

            <div className="ds-sheet__cols">
              <span>{c.colSet}</span>
              <span>{c.colWeight}</span>
              <span />
              <span>{c.colReps}</span>
              <span />
            </div>

            {EX.sets.map((s, i) => {
              const completed = i === 0 && s1Done;
              return (
                <SetRow
                  key={i}
                  setNumber={i + 1}
                  weight={s.weight}
                  reps={s.reps}
                  completed={completed}
                  current={!completed && i === currentIdx}
                  checkPressed={i === 0 && index === 1 && !reduced}
                />
              );
            })}

            <div className="ds-sheet__nav">
              <span className="ds-display ds-sheet__prev">{c.prev}</span>
              <Button title={c.next} variant="dark" className="ds-btn-56" />
            </div>
          </div>

          <AnimatePresence initial={false}>
            {resting ? (
              <motion.div
                key="rest"
                className="ds-session__rest"
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: reduced ? 0 : 0.2 },
                }}
                transition={
                  reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_OUT }
                }
              >
                <RestView
                  totalSec={EX.restSec}
                  fromSec={EX.restSec}
                  toSec={EX.restSec - 3}
                  runMs={3000}
                  playing={active}
                  reduced={reduced}
                  nextLabel={c.nextLabel(num(TARGET.weight), num(TARGET.reps))}
                  nextImage={exerciseImage(EX.externalId)}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}
