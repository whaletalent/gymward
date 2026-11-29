// "Conquistas" screen (app/src/app/achievements.tsx + AchievementGrid.tsx, achievement-tiles.png): the whole
// catalog in a 4-column grid; each tile is a name pill in the category colour with the medal hanging from it,
// all grey while locked. The demo colours three of them in, one by one (bronze, prata, ouro) with a spring.
import { motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Icon } from "../ui/Icon";
import {
  Medal,
  medalColor,
  type MedalCategory,
  type MedalTier,
} from "../ui/Medal";
import { enter } from "./shared";
import { useI18n } from "../../i18n/I18n";
import type { Dict } from "../../i18n/en";

const STEPS = [
  { id: "enter", ms: 900 },
  { id: "unlock1", ms: 750 },
  { id: "unlock2", ms: 750 },
  { id: "unlock3", ms: 900 },
  { id: "hold", ms: 2200 },
] as const;

type AchievementId = keyof Dict["demo"]["achievements"]["names"];
type Tile = { id: AchievementId; tier: MedalTier };

// Achievements seed (supabase/migrations/20260504015036_gamification_schema.sql), in sort_order.
// Names come from the dictionary (demo.achievements.names).
const CATALOG: Tile[] = [
  { id: "volume_1k", tier: "bronze" },
  { id: "volume_10k", tier: "silver" },
  { id: "volume_100k", tier: "gold" },
  { id: "volume_1m", tier: "platinum" },
  { id: "frequency_1", tier: "bronze" },
  { id: "frequency_10", tier: "bronze" },
  { id: "frequency_50", tier: "silver" },
  { id: "frequency_100", tier: "gold" },
  { id: "frequency_250", tier: "platinum" },
  { id: "streak_4w", tier: "bronze" },
  { id: "streak_12w", tier: "silver" },
  { id: "streak_26w", tier: "gold" },
  { id: "streak_52w", tier: "platinum" },
  { id: "variety_5", tier: "bronze" },
  { id: "variety_25", tier: "silver" },
  { id: "variety_50", tier: "gold" },
  { id: "variety_75", tier: "platinum" },
  { id: "coverage_all", tier: "gold" },
  { id: "pr_1", tier: "bronze" },
  { id: "pr_10", tier: "silver" },
  { id: "pr_50", tier: "gold" },
  { id: "custom_1", tier: "bronze" },
  { id: "custom_5", tier: "silver" },
  { id: "custom_10", tier: "gold" },
];

/** Unlock order: the volume ladder, bronze → prata → ouro. */
const UNLOCKS: AchievementId[] = ["volume_1k", "volume_10k", "volume_100k"];

const category = (id: string) => id.split("_")[0] as MedalCategory;

const SPRING = { type: "spring" as const, visualDuration: 0.45, bounce: 0.4 };
const FADE = { duration: 0.2, ease: [0.23, 1, 0.32, 1] as const };

function AchievementTile({
  tile,
  unlocked,
  reduced,
}: {
  tile: Tile;
  unlocked: boolean;
  reduced: boolean;
}) {
  const { t } = useI18n();
  const cat = category(tile.id);
  const instant = { duration: 0 };
  return (
    <div className="ds-ach-tile" data-unlocked={unlocked ? "true" : "false"}>
      <span
        className="ds-ach-tile__pill"
        style={{ background: medalColor(cat, true) }}
      >
        <motion.span
          className="ds-ach-tile__pillOn"
          style={{ background: medalColor(cat) }}
          initial={false}
          animate={{ opacity: unlocked ? 1 : 0 }}
          transition={reduced ? instant : FADE}
        />
        <span
          className={`ds-display ds-ach-tile__name${unlocked ? "" : " is-locked"}`}
        >
          {t.demo.achievements.names[tile.id]}
        </span>
      </span>
      <span className="ds-ach-tile__medal">
        <motion.span
          className="ds-ach-tile__medalLayer"
          initial={false}
          animate={{ opacity: unlocked ? 0 : 1 }}
          transition={reduced ? instant : FADE}
        >
          <Medal category={cat} tier={tile.tier} locked size={54} hanging />
        </motion.span>
        <motion.span
          className="ds-ach-tile__medalLayer ds-ach-tile__medalOn"
          initial={false}
          animate={
            unlocked ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }
          }
          transition={reduced ? instant : unlocked ? SPRING : FADE}
        >
          <Medal category={cat} tier={tile.tier} size={54} hanging />
        </motion.span>
      </span>
    </div>
  );
}

export function AchievementsDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  // enter = 0 unlocked, unlock1 = 1 … unlock3/hold = 3.
  const unlockedCount = Math.min(index, UNLOCKS.length);
  const unlocked = new Set(UNLOCKS.slice(0, unlockedCount));
  const { t, num } = useI18n();

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen ds-ach">
          <motion.div className="ds-ach__top" {...enter(reduced)}>
            <span className="ds-back">
              <Icon name="chevron-left" size={20} color="var(--text)" />
            </span>
            <span className="ds-display ds-ach__title">
              {t.demo.achievements.title}
            </span>
            <span className="ds-display ds-ach__count">
              {num(unlocked.size)} / {num(CATALOG.length)}
            </span>
          </motion.div>
          <motion.div className="ds-ach__grid" {...enter(reduced, 0.05)}>
            {CATALOG.map((tile) => (
              <AchievementTile
                key={tile.id}
                tile={tile}
                unlocked={unlocked.has(tile.id)}
                reduced={reduced}
              />
            ))}
          </motion.div>
        </div>
      </PhoneFrame>
    </div>
  );
}
