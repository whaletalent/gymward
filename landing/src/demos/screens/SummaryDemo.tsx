// Workout summary (app/src/components/WorkoutSummary.tsx + Summary.dc.html): "Treino concluído!", stats,
// calorie pill, the green XP card counting up, then the level-up tile and the unlocked achievements.
// Order follows the app's stagger: kcal pill before the XP card.
import { asset } from "../../lib/asset";
import { useEffect, useState } from "react";
import { animate, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { Medal, type MedalCategory, type MedalTier } from "../ui/Medal";
import { USER, WORKOUTS } from "../data";
import { EASE_OUT, enter, pop, reveal, workoutTitle } from "./shared";

const STEPS = [
  { id: "enter", ms: 900 },
  { id: "kcal", ms: 700 },
  { id: "xp", ms: 1400 },
  { id: "level", ms: 1100 },
  { id: "hold", ms: 2200 },
] as const;

const WORKOUT = WORKOUTS[0];
const TOTAL_SETS = WORKOUT.exercises.reduce((n, e) => n + e.sets.length, 0); // 10
const VOLUME = WORKOUT.exercises.reduce(
  (v, e) => v + e.sets.reduce((s, x) => s + x.weight * x.reps, 0),
  0,
);
const MINUTES = 48;
const KCAL = 350; // demo value

// Achievements from the seed (xp_reward): the PR from the Rest demo, and the 10th workout.
const UNLOCKED: {
  id: string;
  name: string;
  category: MedalCategory;
  tier: MedalTier;
  xp: number;
}[] = [
  { id: "pr_1", name: "Novo Recorde", category: "pr", tier: "bronze", xp: 100 },
  {
    id: "frequency_10",
    name: "Iniciante Dedicado",
    category: "frequency",
    tier: "bronze",
    xp: 100,
  },
];

// finish_workout_session: 10 XP per set, 100 per finished workout, plus achievement rewards.
const XP_SETS = TOTAL_SETS * 10;
const XP_WORKOUT = 100;
const XP_ACH = UNLOCKED.reduce((n, a) => n + a.xp, 0);
const XP_TOTAL = XP_SETS + XP_WORKOUT + XP_ACH; // 400: 1460 → 1860 total XP crosses level 6 (1543)

const TIER_COLOR: Record<MedalTier, string> = {
  bronze: "var(--tier-bronze)",
  silver: "var(--tier-silver)",
  gold: "var(--tier-gold)",
  platinum: "var(--tier-platinum)",
};

export function SummaryDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const showKcal = index >= 1;
  const showXp = index >= 2;
  const showLevel = index >= 3;
  const [xp, setXp] = useState(reduced ? XP_TOTAL : 0);

  // useCountUp: 0 → total after 300 ms, ~600 ms ease-out.
  useEffect(() => {
    if (reduced) {
      setXp(XP_TOTAL);
      return;
    }
    if (!showXp) {
      setXp(0);
      return;
    }
    const c = animate(0, XP_TOTAL, {
      duration: 0.6,
      delay: 0.3,
      ease: EASE_OUT,
      onUpdate: (v) => setXp(Math.round(v)),
    });
    return () => c.stop();
  }, [showXp, reduced]);

  const stats = [
    { value: String(MINUTES), label: "minutos" },
    { value: String(TOTAL_SETS), label: "séries" },
    { value: VOLUME.toLocaleString("pt-BR"), label: "kg volume" },
  ];

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-summary">
          <div className="ds-summary__scroll">
            <div className="ds-summary__hero">
              <motion.div className="ds-summary__heroText" {...enter(reduced)}>
                <span className="ds-summary__title">
                  Treino
                  <br />
                  concluído!
                </span>
                <span className="ds-summary__workout">
                  {workoutTitle(WORKOUT)}
                </span>
              </motion.div>
              <motion.img
                className="ds-summary__heroImg"
                src={asset("/demo/summary.webp")}
                alt=""
                draggable={false}
                {...pop(reduced, 0.05)}
              />
            </div>

            <motion.div className="ds-summary__stats" {...enter(reduced, 0.1)}>
              {stats.map((s) => (
                <div key={s.label} className="ds-summary__stat">
                  <span className="ds-display ds-summary__statValue">
                    {s.value}
                  </span>
                  <span className="ds-summary__statLabel">{s.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="ds-summary__kcal"
              {...reveal(showKcal, reduced)}
            >
              <Icon name="flame" size={16} color="var(--coral)" />
              <span>≈ {KCAL} kcal · estimativa</span>
            </motion.div>

            <motion.div {...reveal(showXp, reduced)}>
              <Card
                color="var(--green)"
                ink="var(--on-accent)"
                className="ds-summary__xpCard"
              >
                <span className="ds-summary__xpTotal">+{xp} XP</span>
                <span className="ds-summary__divider" />
                <span className="ds-summary__xpRow">
                  <span>Séries ({TOTAL_SETS}×10)</span>
                  <span>+{XP_SETS}</span>
                </span>
                <span className="ds-summary__xpRow">
                  <span>Treino finalizado</span>
                  <span>+{XP_WORKOUT}</span>
                </span>
                <span className="ds-summary__xpRow">
                  <span>Conquistas desbloqueadas</span>
                  <span>+{XP_ACH}</span>
                </span>
              </Card>
            </motion.div>

            <motion.div {...reveal(showLevel, reduced, "pop")}>
              <Card
                color="var(--yellow)"
                radius={24}
                className="ds-summary__tile"
              >
                <span className="ds-summary__levelLabel">Subiu de nível</span>
                <span className="ds-display ds-summary__levelText">
                  Level {USER.level - 1} → {USER.level}
                </span>
              </Card>
            </motion.div>

            {UNLOCKED.map((a, i) => (
              <motion.div
                key={a.id}
                {...reveal(showLevel, reduced, "pop", 0.3 + i * 0.06)}
              >
                <Card
                  color={TIER_COLOR[a.tier]}
                  radius={24}
                  className="ds-summary__tile ds-summary__ach"
                >
                  <Medal category={a.category} tier={a.tier} size={48} />
                  <span className="ds-summary__achInfo">
                    <span className="ds-summary__achTier">
                      {a.tier.toUpperCase()} — +{a.xp} XP
                    </span>
                    <span className="ds-display ds-summary__achName">
                      {a.name}
                    </span>
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="ds-summary__footer">
            <Button title="Fechar" size="lg" className="ds-summary__close" />
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
