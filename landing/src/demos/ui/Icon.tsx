// Port of app/src/components/ui/Icon.tsx: the same 24×24 round-stroke glyphs, as inline SVG.
type Prim =
  | { d: string }
  | { circle: [cx: number, cy: number, r: number] }
  | { rect: [x: number, y: number, w: number, h: number, rx: number] };

type Def = { fill?: boolean; prims: Prim[] };

const ICONS = {
  "chevron-left": { prims: [{ d: "M15 5l-7 7 7 7" }] },
  "chevron-right": { prims: [{ d: "M9 5l7 7-7 7" }] },
  search: { prims: [{ circle: [11, 11, 7] }, { d: "M20 20l-3.5-3.5" }] },
  check: { prims: [{ d: "M5 12l5 5 9-10" }] },
  plus: { prims: [{ d: "M12 5v14M5 12h14" }] },
  drag: { prims: [{ d: "M4 8h16M4 12h16M4 16h16" }] },
  close: { prims: [{ d: "M6 6l12 12M18 6L6 18" }] },
  lock: {
    prims: [{ rect: [5, 11, 14, 10, 2] }, { d: "M8 11V8a4 4 0 0 1 8 0v3" }],
  },
  flame: {
    prims: [
      {
        d: "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.5 2 2.5 0-3 .2-5.6 1-8z",
      },
    ],
  },
  clipboard: {
    prims: [
      { rect: [5, 4, 14, 17, 2] },
      { d: "M9 4V3h6v1M9 10h6M9 14h6M9 18h3" },
    ],
  },
  play: { fill: true, prims: [{ d: "M7 4.5v15l13-7.5z" }] },
  home: {
    prims: [
      { d: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    ],
  },
  dumbbell: {
    prims: [{ d: "M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11" }],
  },
  trophy: {
    prims: [
      {
        d: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
      },
    ],
  },
  user: {
    prims: [
      { circle: [12, 8, 4] },
      { d: "M4 21c1-4.2 4.1-6.5 8-6.5s7 2.3 8 6.5" },
    ],
  },
  camera: {
    prims: [{ d: "M4 8h3l2-3h6l2 3h3v11H4z" }, { circle: [12, 13, 3.5] }],
  },
  star: {
    prims: [
      {
        d: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
      },
    ],
  },
  chart: { prims: [{ d: "M4 20h16M7 16V9M12 16V5M17 16v-4" }] },
  share: {
    prims: [
      { d: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" },
    ],
  },
  users: {
    prims: [
      { circle: [9, 8, 3.5] },
      {
        d: "M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.8 2.6 2.5 3 5.2",
      },
    ],
  },
  crown: {
    fill: true,
    prims: [{ d: "M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-2 11H5z" }],
  },
  "user-plus": {
    prims: [
      { circle: [10, 8, 3.5] },
      {
        d: "M3.5 20c.8-3.6 3.4-5.5 6.5-5.5 1.4 0 2.7.4 3.8 1.1M18 14v6M15 17h6",
      },
    ],
  },
  gem: { prims: [{ d: "M6 3h12l3 6-9 12L3 9z" }, { d: "M3 9h18" }] },
} satisfies Record<string, Def>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

export type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
};

export function Icon({
  name,
  size = 22,
  color = "var(--on-accent)",
  strokeWidth = 2,
  className,
}: IconProps) {
  const { fill, prims } = ICONS[name] as Def;
  const paint = fill
    ? { fill: color, stroke: "none" }
    : {
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
      };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {prims.map((p, i) => {
        if ("d" in p) return <path key={i} d={p.d} {...paint} />;
        if ("circle" in p)
          return (
            <circle
              key={i}
              cx={p.circle[0]}
              cy={p.circle[1]}
              r={p.circle[2]}
              {...paint}
            />
          );
        const [x, y, width, height, rx] = p.rect;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={width}
            height={height}
            rx={rx}
            {...paint}
          />
        );
      })}
    </svg>
  );
}
