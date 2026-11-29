// "Meu Treino" tab (app/src/app/(tabs)/workouts.tsx + WorkoutCard.tsx + Workouts.dc.html): the A/B/C rotation.
// Interaction: a tap on the Treino B card — PressableScale "card" press (scale 0.985, 160 ms ease-out in and out).
import { motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { WORKOUTS } from "../data";
import {
  EASE_OUT,
  TabBar,
  WORKOUT_IMAGES,
  enter,
  workoutTitle,
} from "./shared";

const STEPS = [
  { id: "enter", ms: 1600 },
  { id: "press", ms: 260 },
  { id: "release", ms: 2200 },
] as const;

const KCAL = [290, 310, 340];

export function WorkoutsDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const PRESSED_CARD = 1; // Treino B
  const pressed = index === 1 && !reduced;

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen ds-workouts">
          <div className="ds-workouts__header">
            <span className="ds-display ds-workouts__title">Meu Treino</span>
            <Button title="Novo treino" icon="plus" className="ds-btn-new" />
          </div>
          <p className="ds-workouts__helper">
            Segure e arraste para reordenar a rotação.
          </p>

          {WORKOUTS.map((w, i) => (
            <motion.div key={w.letter} {...enter(reduced, i * 0.06)}>
              <motion.div
                initial={false}
                animate={{ scale: pressed && i === PRESSED_CARD ? 0.985 : 1 }}
                transition={
                  reduced ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT }
                }
              >
                <Card color={w.color} ink={w.ink} className="ds-wcard">
                  <img
                    className="ds-wcard__tile"
                    src={WORKOUT_IMAGES[i]}
                    alt=""
                    draggable={false}
                  />
                  <div className="ds-wcard__top">
                    <span className="ds-display ds-wcard__name">
                      {workoutTitle(w)}
                    </span>
                    <Icon name="drag" size={20} color={w.ink} />
                  </div>
                  <span className="ds-wcard__meta">
                    {w.exercises.length} exercícios · ≈ {KCAL[i]} kcal
                  </span>
                  <Button
                    title="INICIAR"
                    variant="dark"
                    accent={w.color}
                    className="ds-btn-42"
                  />
                </Card>
              </motion.div>
            </motion.div>
          ))}

          <TabBar active="dumbbell" />
        </div>
      </PhoneFrame>
    </div>
  );
}
