export const theme = {
  colors: {
    background: "#1a1028",
    surface: "#241838",
    surfaceLight: "#2e2045",
    card: "#322252",

    primary: "#a855f7",
    primaryLight: "#c084fc",
    secondary: "#06d6a0",
    secondaryLight: "#34d399",
    accent: "#f472b6",
    warning: "#fbbf24",
    danger: "#ef4444",
    streak: "#f97316",

    text: "#ffffff",
    textSecondary: "#a1a1aa",
    textMuted: "#71717a",

    xpBar: "#a855f7",
    xpBarBg: "#3f3f46",
    levelBadge: "#06d6a0",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  fontSize: { xs: 10, sm: 12, md: 14, lg: 16, xl: 20, xxl: 26, xxxl: 32 },
  fontWeight: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    extrabold: "800" as const,
  },
} as const;

export type Theme = typeof theme;
