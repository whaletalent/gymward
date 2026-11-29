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
import { USER, demoWorkouts } from "../data";
import { en } from "../../i18n/en";
import {
  EASE_OUT,
  enter,
  pop,
  reveal,
  useDemoI18n,
  workoutTitle,
} from "./shared";

const STEPS = [
  { id: "enter", ms: 900 },
  { id: "kcal", ms: 700 },
  { id: "xp", ms: 1400 },
  { id: "level", ms: 1100 },
  { id: "hold", ms: 2200 },
] as const;

// Set counts and loads don't depend on the language.
const WORKOUT = demoWorkouts(en)[0];
const TOTAL_SETS = WORKOUT.exercises.reduce((n, e) => n + e.sets.length, 0); // 10
const VOLUME = WORKOUT.exercises.reduce(
  (v, e) => v + e.sets.reduce((s, x) => s + x.weight * x.reps, 0),
  0,
);
const MINUTES = 48;
const KCAL = 350; // demo value

// Achievements from the seed (xp_reward): the PR from the Rest demo, and the 10th workout.
const UNLOCKED: {
  id: "pr_1" | "frequency_10";
  category: MedalCategory;
  tier: MedalTier;
  xp: number;
}[] = [
  { id: "pr_1", category: "pr", tier: "bronze", xp: 100 },
  {
    id: "frequency_10",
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
  const { t, num, workouts } = useDemoI18n();
  const c = t.demo.summary;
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
    { value: num(MINUTES), label: c.minutes },
    { value: num(TOTAL_SETS), label: c.sets },
    { value: num(VOLUME), label: c.volume },
  ];

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-summary">
          <div className="ds-summary__scroll">
            <div className="ds-summary__hero">
              <motion.div className="ds-summary__heroText" {...enter(reduced)}>
                <span className="ds-summary__title">
                  {c.titleLine1}
                  <br />
                  {c.titleLine2}
                </span>
                <span className="ds-summary__workout">
                  {workoutTitle(t, workouts[0])}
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
              <span>{c.kcal(num(KCAL))}</span>
            </motion.div>

            <motion.div {...reveal(showXp, reduced)}>
              <Card
                color="var(--green)"
                ink="var(--on-accent)"
                className="ds-summary__xpCard"
              >
                <span className="ds-summary__xpTotal">+{num(xp)} XP</span>
                <span className="ds-summary__divider" />
                <span className="ds-summary__xpRow">
                  <span>{c.xpSets(num(TOTAL_SETS))}</span>
                  <span>+{num(XP_SETS)}</span>
                </span>
                <span className="ds-summary__xpRow">
                  <span>{c.xpWorkout}</span>
                  <span>+{num(XP_WORKOUT)}</span>
                </span>
                <span className="ds-summary__xpRow">
                  <span>{c.xpAchievements}</span>
                  <span>+{num(XP_ACH)}</span>
                </span>
              </Card>
            </motion.div>

            <motion.div {...reveal(showLevel, reduced, "pop")}>
              <Card
                color="var(--yellow)"
                radius={24}
                className="ds-summary__tile"
              >
                <span className="ds-summary__levelLabel">{c.levelUp}</span>
                <span className="ds-display ds-summary__levelText">
                  {c.level(num(USER.level - 1), num(USER.level))}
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
                      {t.demo.tiers[a.tier]} — +{num(a.xp)} XP
                    </span>
                    <span className="ds-display ds-summary__achName">
                      {t.demo.achievements.names[a.id]}
                    </span>
                  </span>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="ds-summary__footer">
            <Button title={c.close} size="lg" className="ds-summary__close" />
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}
