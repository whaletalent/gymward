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

const STEPS = [
  { id: "enter", ms: 900 },
  { id: "unlock1", ms: 750 },
  { id: "unlock2", ms: 750 },
  { id: "unlock3", ms: 900 },
  { id: "hold", ms: 2200 },
] as const;

type Tile = { id: string; name: string; tier: MedalTier };

// Achievements seed (supabase/migrations/20260504015036_gamification_schema.sql), in sort_order.
const CATALOG: Tile[] = [
  { id: "volume_1k", name: "Levantando Pesos", tier: "bronze" },
  { id: "volume_10k", name: "Tonelada", tier: "silver" },
  { id: "volume_100k", name: "Cem Toneladas", tier: "gold" },
  { id: "volume_1m", name: "Milhão", tier: "platinum" },
  { id: "frequency_1", name: "Primeiro Treino", tier: "bronze" },
  { id: "frequency_10", name: "Iniciante Dedicado", tier: "bronze" },
  { id: "frequency_50", name: "Habituado", tier: "silver" },
  { id: "frequency_100", name: "Centurião", tier: "gold" },
  { id: "frequency_250", name: "Veterano", tier: "platinum" },
  { id: "streak_4w", name: "Mês Inteiro", tier: "bronze" },
  { id: "streak_12w", name: "Trimestre", tier: "silver" },
  { id: "streak_26w", name: "Semestre", tier: "gold" },
  { id: "streak_52w", name: "Ano de Disciplina", tier: "platinum" },
  { id: "variety_5", name: "Explorador", tier: "bronze" },
  { id: "variety_25", name: "Curioso", tier: "silver" },
  { id: "variety_50", name: "Eclético", tier: "gold" },
  { id: "variety_75", name: "Mestre dos Movimentos", tier: "platinum" },
  { id: "coverage_all", name: "Corpo Todo", tier: "gold" },
  { id: "pr_1", name: "Novo Recorde", tier: "bronze" },
  { id: "pr_10", name: "Quebrador de Marcas", tier: "silver" },
  { id: "pr_50", name: "Caça-PRs", tier: "gold" },
  { id: "custom_1", name: "Criador", tier: "bronze" },
  { id: "custom_5", name: "Inventor", tier: "silver" },
  { id: "custom_10", name: "Coreógrafo", tier: "gold" },
];

/** Unlock order: the volume ladder, bronze → prata → ouro. */
const UNLOCKS = ["volume_1k", "volume_10k", "volume_100k"];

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
          {tile.name}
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

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen ds-ach">
          <motion.div className="ds-ach__top" {...enter(reduced)}>
            <span className="ds-back">
              <Icon name="chevron-left" size={20} color="var(--text)" />
            </span>
            <span className="ds-display ds-ach__title">Conquistas</span>
            <span className="ds-display ds-ach__count">
              {unlocked.size} / {CATALOG.length}
            </span>
          </motion.div>
          <motion.div className="ds-ach__grid" {...enter(reduced, 0.05)}>
            {CATALOG.map((t) => (
              <AchievementTile
                key={t.id}
                tile={t}
                unlocked={unlocked.has(t.id)}
                reduced={reduced}
              />
            ))}
          </motion.div>
        </div>
      </PhoneFrame>
    </div>
  );
}
