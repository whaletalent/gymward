// Home tab (app/src/app/(tabs)/home.tsx + Home.dc.html): header, XP hero card, "Próximo treino" card.
import { useEffect, useState } from "react";
import { animate, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { ProgressBar } from "../ui/ProgressBar";
import { USER, WORKOUTS } from "../data";
import { EASE_OUT, TabBar, WORKOUT_IMAGES, enter, workoutTitle } from "./shared";

const STEPS = [
  { id: "enter", ms: 700 },
  { id: "xpFill", ms: 1300 },
  { id: "nextWorkout", ms: 1400 },
  { id: "hold", ms: 2200 },
] as const;

const NEXT_INDEX = 1; // Treino B: A was done last, the rotation moves on.
const NEXT = WORKOUTS[NEXT_INDEX];
const NEXT_KCAL = 310;

export function HomeDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const filled = index >= 1;
  const showNext = index >= 2;
  const [xp, setXp] = useState(reduced ? USER.xp : 0);

  // Count-up in step with the bar (900 ms ease-out, like ProgressBar's transition).
  useEffect(() => {
    if (reduced) {
      setXp(USER.xp);
      return;
    }
    if (!filled) {
      setXp(0);
      return;
    }
    const c = animate(0, USER.xp, { duration: 0.9, ease: EASE_OUT, onUpdate: (v) => setXp(Math.round(v)) });
    return () => c.stop();
  }, [filled, reduced]);

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen">
          <motion.div className="ds-home-header" {...enter(reduced)}>
            <Avatar initials={USER.initials} size={52} />
            <div className="ds-home-header__titles">
              <span className="ds-display ds-home-header__greeting ds-ellipsis">{`Fala, ${USER.name}!`.toLocaleUpperCase("pt-BR")}</span>
              <span className="ds-home-header__sub">Bora treinar?</span>
            </div>
            <span className="ds-streak ds-display">
              <Icon name="flame" size={18} color="var(--coral)" />
              {USER.streakWeeks} sem
            </span>
          </motion.div>

          <motion.div {...enter(reduced, 0.06)}>
            <Card color="var(--yellow)" ink="var(--on-accent)" className="ds-xp">
              <img className="ds-xp__hero" src="/demo/hero-athlete.webp" alt="" draggable={false} />
              <div className="ds-xp__col">
                <span className="ds-xp__label">Progresso</span>
                <span className="ds-xp__level">Level {USER.level}</span>
                <span className="ds-xp__label">
                  Esta semana: {USER.weekDone}/{USER.weekGoal} treinos
                </span>
              </div>
              <div className="ds-xp__col ds-xp__col--bar">
                <ProgressBar
                  progress={filled ? USER.xp / USER.xpNext : 0}
                  trackColor="var(--xp-track)"
                  fillColor="var(--on-accent)"
                />
                <span className="ds-display ds-xp__xp">
                  {xp} / {USER.xpNext} XP
                </span>
              </div>
            </Card>
          </motion.div>

          <motion.div className="ds-section" {...enter(reduced, 0.12)}>
            <span className="ds-display ds-section__title">Próximo treino</span>
            <span className="ds-section__link">Ver todos</span>
          </motion.div>

          <motion.div
            initial={false}
            animate={showNext ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_OUT }}
          >
            <Card color={NEXT.color} ink={NEXT.ink} className="ds-next">
              <img className="ds-next__tile" src={WORKOUT_IMAGES[NEXT_INDEX]} alt="" draggable={false} />
              <div className="ds-next__top">
                <div className="ds-next__titles">
                  <span className="ds-display ds-next__name">{workoutTitle(NEXT)}</span>
                  <span className="ds-next__count">{NEXT.exercises.length} exercícios · estimativa</span>
                </div>
                <span className="ds-kcal">
                  <b>{NEXT_KCAL}</b>
                  <span>kcal</span>
                </span>
              </div>
              <div className="ds-next__list">
                {NEXT.exercises.slice(0, 3).map((e) => (
                  <span key={e.externalId} className="ds-next__item ds-ellipsis">
                    {e.name} — {e.sets.length}x{e.sets[0].reps}
                  </span>
                ))}
              </div>
              <div className="ds-next__start">
                <Button
                  title="INICIAR"
                  variant="dark"
                  icon="play"
                  iconPosition="end"
                  className="ds-btn-48"
                />
              </div>
            </Card>
          </motion.div>

          <TabBar active="home" />
        </div>
      </PhoneFrame>
    </div>
  );
}
