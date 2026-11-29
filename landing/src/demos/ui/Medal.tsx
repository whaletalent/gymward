import { asset } from "../../lib/asset";
// SVG port of app/src/components/ui/AchievementBadge.tsx (non-hanging variant): ribbon colour from the
// category, metal from the tier, category icon from /demo/achievements/{category}(-locked).png.
export type MedalCategory =
  "volume" | "frequency" | "streak" | "variety" | "coverage" | "pr" | "custom";
export type MedalTier = "bronze" | "silver" | "gold" | "platinum";

const TIER_RING: Record<MedalTier, string> = {
  bronze: "var(--tier-bronze)",
  silver: "var(--tier-silver)",
  gold: "var(--tier-gold)",
  platinum: "var(--tier-platinum)",
};

const RIBBON: Record<MedalCategory, string> = {
  volume: "var(--green)",
  frequency: "var(--blue)",
  streak: "var(--coral)",
  variety: "var(--blue)",
  coverage: "var(--green)",
  pr: "var(--yellow)",
  custom: "var(--yellow)",
};

/** Category colour (ribbon, name pill on tiles); grey when locked. */
export function medalColor(category: MedalCategory, locked = false): string {
  return locked ? "var(--check-off)" : RIBBON[category];
}

export type MedalProps = {
  category: MedalCategory;
  tier: MedalTier;
  locked?: boolean;
  /** Width in px (default 32). The hanging variant is a little taller (width × 52/48). */
  size?: number;
  /** Longer ribbon that hangs from something above it (the name pill on achievement tiles). */
  hanging?: boolean;
};

// Extra ribbon length of the hanging variant (viewBox units), as in AchievementBadge.
const HANG = 4;

export function Medal({
  category,
  tier,
  locked = false,
  size = 32,
  hanging = false,
}: MedalProps) {
  const ribbon = medalColor(category, locked);
  const metal = locked ? "var(--border-strong)" : TIER_RING[tier];
  const href = asset(
    `demo/achievements/${category}${locked ? "-locked" : ""}.png`,
  );
  const o = hanging ? HANG : 0;
  const h = 48 + o;
  return (
    <svg
      width={size}
      height={(size * h) / 48}
      viewBox={`0 0 48 ${h}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={`M38 0h-8.5l-9 ${18 + o}h8.5z`}
        fill={ribbon}
        fillOpacity={0.5}
      />
      <path d={`M10 0h8.5l9 ${18 + o}H19z`} fill={ribbon} />
      <g transform={`translate(0 ${o})`}>
        <circle cx={24} cy={31} r={16} fill={metal} />
        <path
          d="M12.2 27.5a12.4 12.4 0 0 1 9-9.2"
          stroke="var(--text)"
          strokeOpacity={locked ? 0.15 : 0.55}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x={19.5} y={13.2} width={9} height={3.6} rx={1.4} fill={metal} />
        <circle cx={24} cy={31} r={13.2} fill="var(--ground)" />
        <image
          x={15.5}
          y={22.5}
          width={17}
          height={17}
          href={href}
          preserveAspectRatio="xMidYMid meet"
        />
      </g>
    </svg>
  );
}
