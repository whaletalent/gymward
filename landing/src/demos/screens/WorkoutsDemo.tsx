// "Meu Treino" tab (app/src/app/(tabs)/workouts.tsx + WorkoutCard.tsx + Workouts.dc.html): the A/B/C rotation.
// The "PRÓXIMO" badge marks the next workout in the rotation and moves from A to B (pops out, springs in).
// Not a layoutId morph: the phone is CSS-scaled, which throws off shared-layout measurements.
import { AnimatePresence, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { WORKOUTS } from "../data";
import { EASE_OUT, TabBar, WORKOUT_IMAGES, enter, workoutTitle } from "./shared";

const STEPS = [
  { id: "enter", ms: 1600 },
  { id: "rotate", ms: 1400 },
  { id: "hold", ms: 2000 },
] as const;

const KCAL = [290, 310, 340];

export function WorkoutsDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const next = index >= 1 ? 1 : 0;

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen ds-workouts">
          <div className="ds-workouts__header">
            <span className="ds-display ds-workouts__title">Meu Treino</span>
            <Button title="Novo treino" icon="plus" className="ds-btn-new" />
          </div>
          <p className="ds-workouts__helper">Segure e arraste para reordenar a rotação.</p>

            {WORKOUTS.map((w, i) => (
              <motion.div key={w.letter} {...enter(reduced, i * 0.06)}>
                <Card color={w.color} ink={w.ink} className="ds-wcard">
                  <img className="ds-wcard__tile" src={WORKOUT_IMAGES[i]} alt="" draggable={false} />
                  <div className="ds-wcard__top">
                    <span className="ds-display ds-wcard__name">{workoutTitle(w)}</span>
                    <Icon name="drag" size={20} color={w.ink} />
                  </div>
                  <span className="ds-wcard__meta">
                    {w.exercises.length} exercícios · ≈ {KCAL[i]} kcal
                  </span>
                  <div className="ds-wcard__badge-slot">
                    <AnimatePresence initial={false}>
                      {next === i ? (
                        <motion.span
                          key="badge"
                          className="ds-badge"
                          style={{ transformOrigin: "left center" }}
                          initial={reduced ? false : { opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={
                            reduced
                              ? { opacity: 0, transition: { duration: 0 } }
                              : { opacity: 0, scale: 0.8, transition: { duration: 0.18, ease: EASE_OUT } }
                          }
                          transition={reduced ? { duration: 0 } : { type: "spring", visualDuration: 0.4, bounce: 0.3, delay: 0.12 }}
                        >
                          PRÓXIMO
                        </motion.span>
                      ) : null}
                    </AnimatePresence>
                  </div>
                  <Button title="INICIAR" variant="dark" accent={w.color} className="ds-btn-42" />
                </Card>
              </motion.div>
            ))}

          <TabBar active="dumbbell" />
        </div>
      </PhoneFrame>
    </div>
  );
}
