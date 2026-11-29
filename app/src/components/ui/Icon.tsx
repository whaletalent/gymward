// app/src/components/ui/Icon.tsx
// Set de ícones Gymward (viewBox 24x24, traço arredondado). Decorativo por padrão: quem usa
// rotula o pai (botão/aba). Cada entrada cita uma prancha de origem em docs/design/gymward.
import React from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { theme } from "../../theme";

type Prim =
  | { d: string }
  | { circle: [cx: number, cy: number, r: number] }
  | { rect: [x: number, y: number, w: number, h: number, rx: number] };

type Def = { fill?: boolean; prims: Prim[] };

const ICONS = {
  // AddExercises
  "chevron-left": { prims: [{ d: "M15 5l-7 7 7 7" }] },
  // AddExercises
  "chevron-right": { prims: [{ d: "M9 5l7 7-7 7" }] },
  // AddExercises
  search: { prims: [{ circle: [11, 11, 7] }, { d: "M20 20l-3.5-3.5" }] },
  // AddExercises
  check: { prims: [{ d: "M5 12l5 5 9-10" }] },
  // Workouts
  plus: { prims: [{ d: "M12 5v14M5 12h14" }] },
  // Editor (alça de arrastar)
  drag: { prims: [{ d: "M4 8h16M4 12h16M4 16h16" }] },
  // Editor
  close: { prims: [{ d: "M6 6l12 12M18 6L6 18" }] },
  // Assessment
  lock: {
    prims: [{ rect: [5, 11, 14, 10, 2] }, { d: "M8 11V8a4 4 0 0 1 8 0v3" }],
  },
  // Home
  flame: {
    prims: [
      {
        d: "M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.5 2 2.5 0-3 .2-5.6 1-8z",
      },
    ],
  },
  // Home
  clipboard: {
    prims: [
      { rect: [5, 4, 14, 17, 2] },
      { d: "M9 4V3h6v1M9 10h6M9 14h6M9 18h3" },
    ],
  },
  // Home (preenchido)
  play: { fill: true, prims: [{ d: "M7 4.5v15l13-7.5z" }] },
  // Home
  home: {
    prims: [
      { d: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    ],
  },
  // Home
  dumbbell: {
    prims: [{ d: "M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11" }],
  },
  // Home
  trophy: {
    prims: [
      {
        d: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
      },
    ],
  },
  // Home
  user: {
    prims: [
      { circle: [12, 8, 4] },
      { d: "M4 21c1-4.2 4.1-6.5 8-6.5s7 2.3 8 6.5" },
    ],
  },
  // Profile
  camera: {
    prims: [{ d: "M4 8h3l2-3h6l2 3h3v11H4z" }, { circle: [12, 13, 3.5] }],
  },
  // Profile
  star: {
    prims: [
      {
        d: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
      },
    ],
  },
  // Profile
  chart: { prims: [{ d: "M4 20h16M7 16V9M12 16V5M17 16v-4" }] },
  // Search
  share: {
    prims: [
      { d: "M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" },
    ],
  },
  // Social
  users: {
    prims: [
      { circle: [9, 8, 3.5] },
      {
        d: "M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.8 2.6 2.5 3 5.2",
      },
    ],
  },
  // Social (preenchido)
  crown: {
    fill: true,
    prims: [{ d: "M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-2 11H5z" }],
  },
  // UserProfile
  "user-plus": {
    prims: [
      { circle: [10, 8, 3.5] },
      {
        d: "M3.5 20c.8-3.6 3.4-5.5 6.5-5.5 1.4 0 2.7.4 3.8 1.1M18 14v6M15 17h6",
      },
    ],
  },
  // UserProfile
  gem: { prims: [{ d: "M6 3h12l3 6-9 12L3 9z" }, { d: "M3 9h18" }] },
  // not in artboards — added for password toggle
  eye: {
    prims: [
      { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" },
      { circle: [12, 12, 3] },
    ],
  },
  "eye-off": {
    prims: [
      {
        d: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24",
      },
      { d: "M1 1l22 22" },
    ],
  },
} satisfies Record<string, Def>;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export function Icon({
  name,
  size = 22,
  color = theme.colors.onAccent,
  strokeWidth = 2,
}: Props) {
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
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {prims.map((p, i) => {
        if ("d" in p) return <Path key={i} d={p.d} {...paint} />;
        if ("circle" in p)
          return (
            <Circle
              key={i}
              cx={p.circle[0]}
              cy={p.circle[1]}
              r={p.circle[2]}
              {...paint}
            />
          );
        const [x, y, width, height, rx] = p.rect;
        return (
          <Rect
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
    </Svg>
  );
}
