export const theme = {
  colors: {
    ground: "#0E0F0E",
    surface: "#1A1C1B",
    elevated: "#242725",
    border: "#2E3230",
    borderStrong: "#3A403C",

    text: "#F4F6F4",
    textSecondary: "#A7B0AA",
    textMuted: "#7C857F",
    chipText: "#C9D0CB",
    checkOff: "#4A524C",
    blueLabel: "#B7BBFA",

    green: "#7DF4A3",
    yellow: "#F5DC7D",
    coral: "#F57F7D",
    blue: "#7D84F5",
    sage: "#87A08F",

    inkBlue: "#22264A",
    inkCoral: "#4A1F1E",
    inkSage: "#1F2E24",
    inkYellow: "#4A4630",
    onAccent: "#0E0F0E",
    // Transparent twins of green/text, so colour transitions fade alpha instead of passing through black
    greenClear: "rgba(125,244,163,0)",
    textClear: "rgba(244,246,244,0)",
    // Track for ink progress bars on accent cards (Home XP hero)
    xpTrack: "rgba(14,15,14,0.14)",
    // TextField focus ring (green @ 14%)
    greenFocus: "rgba(125,244,163,0.14)",
    // Drop-shadow colour (FloatingTabBar)
    shadow: "#000000",
    onAccentClear: "rgba(14,15,14,0)",
    // Scrims: modal backdrop (achievement detail) and busy overlay on the avatar (upload)
    scrim: "rgba(0,0,0,0.7)",
    scrimSoft: "rgba(0,0,0,0.45)",

    // Light sheet (Session set table): ink-on-paper surface over the exercise image
    sheet: "#F4F6F4",
    sheetRaised: "#FFFFFF",
    sheetField: "#EDEFEC",
    sheetInkSoft: "#4A524C",
    sheetMuted: "#6B746E",
    sheetGhost: "#8A938D",
    sheetLine: "#BFC6C0",

    // Achievement tiers (Summary tiles, AchievementGrid borders)
    tierBronze: "#cd7f32",
    tierSilver: "#c0c0c0",
    tierGold: "#ffd700",
    tierPlatinum: "#e5e4e2",

    // Legacy keys (remapped to the Gymward palette)
    background: "#0E0F0E",
    surfaceLight: "#242725",
    card: "#242725",
    primary: "#7DF4A3",
    primaryLight: "#7DF4A3",
    secondary: "#7DF4A3",
    secondaryLight: "#7DF4A3",
    accent: "#F57F7D",
    warning: "#F57F7D",
    danger: "#F57F7D",
    streak: "#F57F7D",
    xpBar: "#F5DC7D",
    xpBarBg: "#242725",
    levelBadge: "#F5DC7D",
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radius: { pill: 999, card: 30, cardSm: 24, tile: 22, tileSm: 16, box: 9 },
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
    display500: "Oxanium_500Medium",
    display600: "Oxanium_600SemiBold",
    display700: "Oxanium_700Bold",
    display800: "Oxanium_800ExtraBold",
    body: "Barlow_400Regular",
    bodyMedium: "Barlow_500Medium",
    bodySemiBold: "Barlow_600SemiBold",
    bodyBold: "Barlow_700Bold",
    // Legacy
    title: "Oxanium_700Bold",
    bodyExtraBold: "Barlow_700Bold",
  },
} as const;

export type Theme = typeof theme;
