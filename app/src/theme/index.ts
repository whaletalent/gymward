export const theme = {
  colors: {
    background: "#0a0a0a",
    surface: "#141414",
    surfaceLight: "#1c1c1c",
    card: "#1c1c1c",

    primary: "#ffc400",
    primaryLight: "#ffd23f",
    secondary: "#06d6a0",
    secondaryLight: "#34d399",
    accent: "#ff6a00",
    warning: "#ff6a00",
    danger: "#ef4444",
    streak: "#ff6a00",

    text: "#ffffff",
    textSecondary: "#a1a1aa",
    textMuted: "#71717a",

    xpBar: "#ffc400",
    xpBarBg: "#262626",
    levelBadge: "#ffc400",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  borderRadius: { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 },
  fontSize: { xs: 11, sm: 13, md: 16, lg: 18, xl: 22, xxl: 30, xxxl: 36 },
  fontWeight: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    extrabold: "800" as const,
  },
  fonts: {
    title: "BebasNeue_400Regular",
    body: "BarlowCondensed_400Regular",
    bodyMedium: "BarlowCondensed_500Medium",
    bodySemiBold: "BarlowCondensed_600SemiBold",
    bodyBold: "BarlowCondensed_700Bold",
    bodyExtraBold: "BarlowCondensed_800ExtraBold",
  },
} as const;

export type Theme = typeof theme;
