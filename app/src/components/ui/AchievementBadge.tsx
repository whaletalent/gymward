// app/src/components/ui/AchievementBadge.tsx
// Colourful achievement medal (ribbon + metal disc), drawn in code with the theme palette.
// - The glyph comes from the category: one icon per family (volume, frequency, streak…).
// - The metal colour comes from the tier (bronze, silver, gold, platinum); the ribbon from the category.
// - Locked: the same drawing in neutral greys.
// The category comes from the id prefix (volume_1k → volume), so the summary's unlocked
// list, which carries no category, still works.
import React from "react";
import Svg, { Circle, G, Path, Rect } from "react-native-svg";
import { theme } from "../../theme";
import type { Achievement } from "../../types";

type Category = Achievement["category"];
type Tier = Achievement["tier"];

const CATEGORIES: Category[] = ["volume", "frequency", "streak", "variety", "coverage", "pr", "custom"];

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

type Palette = { green: string; yellow: string; coral: string; blue: string; sage: string; light: string; dark: string };

const COLOR: Palette = {
  green: theme.colors.green,
  yellow: theme.colors.yellow,
  coral: theme.colors.coral,
  blue: theme.colors.blue,
  sage: theme.colors.sage,
  light: theme.colors.text,
  dark: theme.colors.ground,
};

// Locked: two greys keep the shapes readable without colour.
const MUTED: Palette = {
  green: theme.colors.checkOff,
  yellow: theme.colors.borderStrong,
  coral: theme.colors.textMuted,
  blue: theme.colors.checkOff,
  sage: theme.colors.checkOff,
  light: theme.colors.textMuted,
  dark: theme.colors.ground,
};

const STROKE = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

// Glyphs on a 24×24 grid, two or three colours each.
function Glyph({ category, c }: { category: Category | null; c: Palette }) {
  switch (category) {
    case "volume": // barbell: bar + big green plates + small yellow plates
      return (
        <>
          <Path d="M1.5 12h21" stroke={c.light} strokeWidth={2} {...STROKE} />
          <Rect x={5} y={6.5} width={3.4} height={11} rx={1.2} fill={c.green} />
          <Rect x={15.6} y={6.5} width={3.4} height={11} rx={1.2} fill={c.green} />
          <Rect x={2.4} y={8.8} width={2.2} height={6.4} rx={1} fill={c.yellow} />
          <Rect x={19.4} y={8.8} width={2.2} height={6.4} rx={1} fill={c.yellow} />
        </>
      );
    case "frequency": // calendar with a check
      return (
        <>
          <Rect x={3.5} y={5} width={17} height={15.5} rx={2.6} fill={c.blue} />
          <Path d="M3.5 7.6a2.6 2.6 0 0 1 2.6-2.6h11.8a2.6 2.6 0 0 1 2.6 2.6V10h-17z" fill={c.yellow} />
          <Path d="M8 3.2v3.6M16 3.2v3.6" stroke={c.light} strokeWidth={2} {...STROKE} />
          <Path d="M8.3 14.6l2.6 2.6 4.8-5.2" stroke={c.light} strokeWidth={2.2} {...STROKE} />
        </>
      );
    case "streak": // flame: coral outside, yellow core
      return (
        <>
          <Path
            d="M12 2c1.2 4 5.8 6.2 5.8 11.6a5.8 5.8 0 0 1-11.6 0c0-2.4 1.2-4.1 2.3-5.2.35 1.8 1.4 2.9 2.3 2.9 0-3.5.2-6.4 1.2-9.3z"
            fill={c.coral}
          />
          <Path
            d="M12 10.6c.7 2.1 2.9 3.2 2.9 5.9a2.9 2.9 0 0 1-5.8 0c0-1.5 1-2.3 1.7-3 .25.9.7 1.3 1.15 1.3 0-1.7-.1-2.9.05-4.2z"
            fill={c.yellow}
          />
        </>
      );
    case "variety": // compass: blue ring, coral north needle, light south needle
      return (
        <>
          <Circle cx={12} cy={12} r={9} stroke={c.blue} strokeWidth={2.6} fill="none" />
          <Path d="M12 5.2l2.4 6.8H9.6z" fill={c.coral} />
          <Path d="M12 18.8L9.6 12h4.8z" fill={c.light} />
          <Circle cx={12} cy={12} r={1.3} fill={c.dark} />
        </>
      );
    case "coverage": // whole body: each part a different colour
      return (
        <>
          <Path d="M4.5 9.6h15" stroke={c.blue} strokeWidth={2.6} {...STROKE} />
          <Path d="M10.6 15.5l-1.6 5.5M13.4 15.5l1.6 5.5" stroke={c.yellow} strokeWidth={2.6} {...STROKE} />
          <Rect x={9.3} y={8.2} width={5.4} height={8} rx={2.2} fill={c.green} />
          <Circle cx={12} cy={4.6} r={2.5} fill={c.green} />
        </>
      );
    case "pr": // personal record: up arrow cut by a bolt
      return (
        <>
          <Path d="M12 2.5l7.5 7.5h-4.3v10.5H8.8V10H4.5z" fill={c.green} />
          <Path
            d="M14.2 6.5L8.4 14.2h3.7l-1.3 6.3 5.9-8.2h-3.7z"
            fill={c.yellow}
            stroke={c.dark}
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
        </>
      );
    case "custom": // created exercise: pencil + plus
      return (
        <>
          <Path d="M15.6 5.4l3.9 3.9L9.2 19.6 4 20.9l1.3-5.2z" fill={c.yellow} />
          <Path d="M15.6 5.4l1.7-1.7a1.3 1.3 0 0 1 1.8 0l2.1 2.1a1.3 1.3 0 0 1 0 1.8l-1.7 1.7z" fill={c.coral} />
          <Path d="M5.3 15.7l3.9 3.9L4 20.9z" fill={c.light} />
          <Path d="M6 2.5v6M3 5.5h6" stroke={c.green} strokeWidth={2.2} {...STROKE} />
        </>
      );
    default: // unknown category: star
      return <Path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill={c.yellow} />;
  }
}

// Ribbon colour per category. The back strap is the same colour at lower opacity, which reads as a fold.
const RIBBON: Record<Category, string> = {
  volume: theme.colors.green,
  frequency: theme.colors.blue,
  streak: theme.colors.coral,
  variety: theme.colors.blue,
  coverage: theme.colors.green,
  pr: theme.colors.yellow,
  custom: theme.colors.yellow,
};

// Category colour (ribbon and the name pill on tiles); grey when locked.
export function achievementColor(id: string, locked = false): string {
  if (locked) return theme.colors.checkOff;
  const category = achievementCategory(id);
  return category ? RIBBON[category] : RIBBON.pr;
}

// Extra ribbon length of the hanging variant (viewBox units).
const HANG = 18;

interface AchievementBadgeProps {
  id: string;
  tier: Tier;
  locked?: boolean;
  /** Width in px. The hanging variant is taller (width × 66/48). */
  size?: number;
  /** Long ribbon that hangs from something above it (the name pill on achievement tiles). */
  hanging?: boolean;
}

// Medal: a ribbon in the category colour, a metal disc in the tier colour (with a highlight), and the
// glyph on a dark centre. Decorative: whoever uses it labels the parent.
export function AchievementBadge({ id, tier, locked = false, size = 32, hanging = false }: AchievementBadgeProps) {
  const category = achievementCategory(id);
  const c = locked ? MUTED : COLOR;
  const ribbon = achievementColor(id, locked);
  const metal = locked ? theme.colors.borderStrong : TIER_RING[tier];
  const o = hanging ? HANG : 0;
  const h = 48 + o;
  return (
    <Svg width={size} height={(size * h) / 48} viewBox={`0 0 48 ${h}`} accessible={false}>
      {/* ribbon: back strap, then the front strap crossing over it */}
      <Path d={`M38 0h-8.5l-9 ${18 + o}h8.5z`} fill={ribbon} fillOpacity={0.5} />
      <Path d={`M10 0h8.5l9 ${18 + o}H19z`} fill={ribbon} />
      <G transform={`translate(0 ${o})`}>
        {/* metal disc + highlight + clasp */}
        <Circle cx={24} cy={31} r={16} fill={metal} />
        <Path d="M12.2 27.5a12.4 12.4 0 0 1 9-9.2" stroke={theme.colors.text} strokeOpacity={locked ? 0.15 : 0.55} strokeWidth={1.8} {...STROKE} />
        <Rect x={19.5} y={13.2} width={9} height={3.6} rx={1.4} fill={metal} />
        {/* dark centre with the category glyph */}
        <Circle cx={24} cy={31} r={13.2} fill={theme.colors.ground} />
        <G transform="translate(12.6 19.6) scale(0.95)">
          <Glyph category={category} c={c} />
        </G>
      </G>
    </Svg>
  );
}
