// The Gymward W: four bars in drawing order (left to right).
// y0/y1 are each bar's vertical extent, used to clip-wipe it in.
export const LOGO_W_VIEWBOX = "-2 -2 375 222";

export type LogoWBar = {
  d: string;
  color: string;
  y0: number;
  y1: number;
  /** Wipe direction: "down" reveals top→bottom, "up" bottom→top. */
  dir: "down" | "up";
};

export const LOGO_W_BARS: LogoWBar[] = [
  {
    d: "M0.563 -0.072H48.532L125.752 216.554H79.727Z",
    color: "#7D96E8",
    y0: -0.072,
    y1: 216.554,
    dir: "down",
  },
  {
    d: "M205.411 0.814H162.352L105.799 160.585L125.744 216.59Z",
    color: "#7DF4A3",
    y0: 0.814,
    y1: 216.59,
    dir: "up",
  },
  {
    d: "M209.686 128.693L231.627 66.785L265.396 160.672L245.339 217.209Z",
    color: "#7DF4A3",
    y0: 66.785,
    y1: 217.209,
    dir: "down",
  },
  {
    d: "M370.527 0.572H322.558L245.338 217.199H291.363Z",
    color: "#E29283",
    y0: 0.572,
    y1: 217.199,
    dir: "up",
  },
];
