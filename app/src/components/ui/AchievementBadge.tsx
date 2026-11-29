// app/src/components/ui/AchievementBadge.tsx
// Achievement medal: ribbon + metal disc, drawn in SVG, with the category's illustrated icon in the centre.
// - The icon comes from the category: one per family (volume, frequency, streak…), PNGs in
//   assets/images/achievements (cut from a generated sheet; a "-locked" grey copy each).
// - The metal colour comes from the tier (bronze, silver, gold, platinum); the ribbon from the category.
// - Locked: grey ribbon, grey metal, grey icon.
// The category comes from the id prefix (volume_1k → volume), so the summary's unlocked
// list, which carries no category, still works.
import React from "react";
import type { ImageSourcePropType } from "react-native";
import Svg, {
  Circle,
  G,
  Image as SvgImage,
  Path,
  Rect,
} from "react-native-svg";
import { theme } from "../../theme";
import type { Achievement } from "../../types";

type Category = Achievement["category"];
type Tier = Achievement["tier"];

const CATEGORIES: Category[] = [
  "volume",
  "frequency",
  "streak",
  "variety",
  "coverage",
  "pr",
  "custom",
];

export function achievementCategory(id: string): Category | null {
  const prefix = id.split("_")[0] as Category;
  return CATEGORIES.includes(prefix) ? prefix : null;
}

const TIER_RING: Record<Tier, string> = {
  bronze: theme.colors.tierBronze,
  silver: theme.colors.tierSilver,
  gold: theme.colors.tierGold,
  platinum: theme.colors.tierPlatinum,
};

type IconKey = Category | "trophy";

const ICONS: Record<
  IconKey,
  { on: ImageSourcePropType; off: ImageSourcePropType }
> = {
  volume: {
    on: require("../../../assets/images/achievements/volume.png"),
    off: require("../../../assets/images/achievements/volume-locked.png"),
  },
  frequency: {
    on: require("../../../assets/images/achievements/frequency.png"),
    off: require("../../../assets/images/achievements/frequency-locked.png"),
  },
  streak: {
    on: require("../../../assets/images/achievements/streak.png"),
    off: require("../../../assets/images/achievements/streak-locked.png"),
  },
  variety: {
    on: require("../../../assets/images/achievements/variety.png"),
    off: require("../../../assets/images/achievements/variety-locked.png"),
  },
  coverage: {
    on: require("../../../assets/images/achievements/coverage.png"),
    off: require("../../../assets/images/achievements/coverage-locked.png"),
  },
  pr: {
    on: require("../../../assets/images/achievements/pr.png"),
    off: require("../../../assets/images/achievements/pr-locked.png"),
  },
  custom: {
    on: require("../../../assets/images/achievements/custom.png"),
    off: require("../../../assets/images/achievements/custom-locked.png"),
  },
  // Unknown category
  trophy: {
    on: require("../../../assets/images/achievements/trophy.png"),
    off: require("../../../assets/images/achievements/trophy-locked.png"),
  },
};

// Ribbon colour per category. The back strap is the same colour
// at lower opacity, which reads as a fold.
const RIBBON: Record<Category, string> = {
  volume: theme.colors.green,
  frequency: theme.colors.blue,
  streak: theme.colors.coral,
  variety: theme.colors.blue,
  coverage: theme.colors.green,
  pr: theme.colors.yellow,
  custom: theme.colors.yellow,
};

const STROKE = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

// Category colour (ribbon and the name pill on tiles); grey when locked.
export function achievementColor(id: string, locked = false): string {
  if (locked) return theme.colors.checkOff;
  const category = achievementCategory(id);
  return category ? RIBBON[category] : theme.colors.yellow;
}

// Extra ribbon length of the hanging variant (viewBox units).
const HANG = 4;

interface AchievementBadgeProps {
  id: string;
  tier: Tier;
  locked?: boolean;
  /** Width in px. The hanging variant is a little taller (width × 52/48). */
  size?: number;
  /** Ribbon that hangs from something above it (the name pill on achievement tiles). */
  hanging?: boolean;
}

// Decorative: whoever uses it labels the parent.
export function AchievementBadge({
  id,
  tier,
  locked = false,
  size = 32,
  hanging = false,
}: AchievementBadgeProps) {
  const category = achievementCategory(id);
  const icon = ICONS[category ?? "trophy"];
  const ribbon = achievementColor(id, locked);
  const metal = locked ? theme.colors.borderStrong : TIER_RING[tier];
  const o = hanging ? HANG : 0;
  const h = 48 + o;
  return (
    <Svg
      width={size}
      height={(size * h) / 48}
      viewBox={`0 0 48 ${h}`}
      accessible={false}
    >
      {/* ribbon: back strap, then the front strap crossing over it */}
      <Path
        d={`M38 0h-8.5l-9 ${18 + o}h8.5z`}
        fill={ribbon}
        fillOpacity={0.5}
      />
      <Path d={`M10 0h8.5l9 ${18 + o}H19z`} fill={ribbon} />
      <G transform={`translate(0 ${o})`}>
        {/* metal disc + highlight + clasp */}
        <Circle cx={24} cy={31} r={16} fill={metal} />
        <Path
          d="M12.2 27.5a12.4 12.4 0 0 1 9-9.2"
          stroke={theme.colors.text}
          strokeOpacity={locked ? 0.15 : 0.55}
          strokeWidth={1.8}
          {...STROKE}
        />
        <Rect x={19.5} y={13.2} width={9} height={3.6} rx={1.4} fill={metal} />
        {/* dark centre with the category icon */}
        <Circle cx={24} cy={31} r={13.2} fill={theme.colors.ground} />
        <SvgImage
          x={15.5}
          y={22.5}
          width={17}
          height={17}
          href={locked ? icon.off : icon.on}
          preserveAspectRatio="xMidYMid meet"
        />
      </G>
    </Svg>
  );
}
