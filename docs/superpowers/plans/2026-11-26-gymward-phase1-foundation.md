# Gymward Phase 1: Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. For every motion decision, also load the `animate-expo` skill (Emil Kowalski's RN motion rules). Its curve and duration tables are authoritative.

**Goal:** Rebrand MaxxRep to Gymward and ship the new theme, assets, icon set, motion primitives, and floating tab bar, so that Phases 2–4 only have to compose screens.

**Architecture:** Tokens live in `app/src/theme/` (`index.ts` for colours, type and radii; `motion.ts` for curves and durations). Primitives live in `app/src/components/ui/`, one file each, all built on `PressableScale` and Reanimated 4 (CSS transitions, layout animations, or shared values; never core `Animated`). Legacy `theme.colors` keys stay, remapped to the new palette, so screens that are not yet re-skinned still compile and look coherent.

**Tech Stack:** Expo SDK 54, RN 0.81 (new arch), Reanimated 4.1 + worklets, Gesture Handler, Expo Router (typed routes), plus new `react-native-svg`, `expo-haptics`, `@expo-google-fonts/oxanium`, `@expo-google-fonts/barlow`.

**Spec:** `docs/superpowers/specs/2026-11-26-gymward-redesign-design.md`. Visual reference: `docs/design/gymward/*.dc.html` (`Main.dc.html` = brand and system; `Home.dc.html` = tab bar).

## Global Constraints

- Install with `npx expo install <pkg>` from `app/`.
- Verification (no unit-test framework): `cd app && npx tsc --noEmit` exits 0, and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds. Both commands run in every task.
- Colours (verbatim): ground `#0E0F0E`, surface `#1A1C1B`, elevated `#242725`, border `#2E3230`, borderStrong `#3A403C`, text `#F4F6F4`, textSecondary `#A7B0AA`, textMuted `#7C857F`, chipText `#C9D0CB`, green `#7DF4A3`, yellow `#F5DC7D`, coral `#F57F7D`, blue `#7D84F5`, sage `#87A08F`. Inks: blue `#22264A`, coral `#4A1F1E`, sage `#1F2E24`, yellow `#4A4630`.
- Curves: `EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)`, `EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1)`, `EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1)`. Never ease-in. Never `scale(0)`.
- Animate only `transform` and `opacity`. The one exception is `width` on an absolutely positioned leaf, such as a progress fill.
- Every animated primitive honours `useReducedMotion()` from Reanimated. Scale and translate become opacity, or are dropped.
- Tab switches never animate.
- Commit to `master` per task with `git -c user.name=whaletalent -c user.email=40327368+whaletalent@users.noreply.github.com commit`. No signatures.
- Copy is pt-BR.

## Review Focus

1. **Fonts fail to load**, for example offline on first launch: the app must still render with system fonts. Keep the existing `fontError` fallthrough in `_layout.tsx`. → Task 1.
2. **Bold text on Android.** A custom font with `fontWeight` set falls back to the system font. Every family must be chosen by weight, and `fontWeight` must be forced to `"normal"`, as `Text.tsx` already does. → Task 1.
3. **Rapid repeated taps or press-and-drag-off** on `PressableScale` must always return to scale 1 and never stick at 0.97. → Task 4, verified in `/dev-ui`.
4. **Reduced motion on** (OS setting): no scale or translate anywhere, and the ProgressBar shows its final width immediately. → Tasks 4 and 5, verified in `/dev-ui`.
5. **Floating tab bar over content and gesture nav:** the bar sits above the home indicator and Android's gesture area (safe-area inset plus 22), and the tab screens get bottom padding so their last item is not hidden behind the bar. → Task 6.

---

### Task 1: Dependencies, fonts, tokens, Text

**Files:**
- Modify: `app/package.json` (via `npx expo install`), `app/src/app/_layout.tsx`, `app/src/theme/index.ts`, `app/src/components/ui/Text.tsx`
- Create: `app/src/theme/motion.ts`

**Interfaces:**
- Produces:
  - `theme.colors` gains `ground, surface, elevated, border, borderStrong, text, textSecondary, textMuted, chipText, green, yellow, coral, blue, sage, inkBlue, inkCoral, inkSage, inkYellow, onAccent` (`onAccent = #0E0F0E`). Legacy keys are remapped:
    - `background→#0E0F0E`, `surfaceLight/card→#242725`, `primary/primaryLight/secondary/secondaryLight→#7DF4A3`
    - `accent/warning/streak/danger→#F57F7D`, `xpBar/levelBadge→#F5DC7D`, `xpBarBg→#242725`
  - `theme.fonts`: `display500|display600|display700|display800` (Oxanium), `body|bodyMedium|bodySemiBold|bodyBold` (Barlow 400–700). Legacy `title` maps to Oxanium 700, and `bodyExtraBold` maps to Barlow 700.
  - `theme.radius`: `{ pill: 999, card: 30, cardSm: 24, tile: 22, tileSm: 16, box: 9 }`. Keep `borderRadius`.
  - `motion.ts` exports `EASE_OUT, EASE_IN_OUT, EASE_SHEET` and `DUR = { press: 160, state: 200, thumb: 240, enter: 420, pop: 520, fill: 900 }`.
  - `<Text variant?: "body" | "display">`: `display` picks the Oxanium family by `fontWeight` (default 700). `body` stays the current behaviour, now on Barlow.

- [ ] **Step 1:** `npx expo install react-native-svg expo-haptics @expo-google-fonts/oxanium @expo-google-fonts/barlow`. Then `npm uninstall @expo-google-fonts/bebas-neue @expo-google-fonts/barlow-condensed`.
- [ ] **Step 2:** Rewrite the tokens and add `motion.ts` as specified above.
- [ ] **Step 3:** In `_layout.tsx`, load `Oxanium_500Medium…Oxanium_800ExtraBold` and `Barlow_400Regular…Barlow_700Bold`. Keep the `fontError` fallthrough. Change the splash and root background to `theme.colors.ground`.
- [ ] **Step 4:** Add the `variant` prop to `Text`. `familyForWeight` takes the variant. An explicit `fontFamily` in the style still wins.
- [ ] **Step 5:** Run `grep -rn "BebasNeue\|BarlowCondensed" src`. Expected: no output.
- [ ] **Step 6:** Run `npx tsc --noEmit` and the Android export (Global Constraints). Expected: both succeed.
- [ ] **Step 7:** Commit: `feat(theme): Gymward tokens, Oxanium/Barlow fonts, motion tokens`.

### Task 2: Brand assets and rename

**Files:**
- Create: `tools/brand-assets/package.json`, `tools/brand-assets/render.mjs`
- Already in repo, untracked: `app/assets/images/*`, which are the 11 canvas images: `wordmark.svg`, `icon-w.svg`, `hero-athlete.webp`, `workout-{blue,coral,sage}.jpg`, `login.jpg`, `register.webp`, `username.webp`, `add-friend.jpg`, `summary.webp`
- Modify: `app/app.json`, `app/package.json` (`name`), `app/src/app/(auth)/login.tsx`, `app/src/app/(auth)/register.tsx`, `app/src/app/friends/search.tsx`
- Generated: `app/assets/icon.png`, `adaptive-icon.png`, `splash-icon.png`, `favicon.png`, `images/wordmark.png`, `images/icon-w.png`

**Interfaces:**
- Produces: `app/assets/images/wordmark.png` (1200 px wide, transparent) and `app/assets/images/icon-w.png` (512 px wide, transparent), used through `<Image>` in later phases.

- [ ] **Step 1:** `render.mjs` uses `@resvg/resvg-js`, a dependency of its own `package.json`, following the existing `tools/*` pattern.
  - `icon.png`: 1024×1024 on `#0E0F0E`, W centred at 62% width.
  - `adaptive-icon.png`: 1024×1024, transparent, W at 50% width, inside the Android safe zone.
  - `splash-icon.png`: wordmark 1200 px wide, transparent.
  - `favicon.png`: 48×48.
  - `wordmark.png` and `icon-w.png` as listed under Interfaces.
  - Run: `cd tools/brand-assets && npm i && node render.mjs`.
- [ ] **Step 2:** In `app.json`:
  - Set `name: "Gymward"`, `slug: "gymward"`, `scheme: "gymward"`.
  - Set `splash.backgroundColor` and `android.adaptiveIcon.backgroundColor` to `#0E0F0E`.
  - Set `splash.resizeMode: "contain"` and the image-picker permission text to `"O Gymward usa suas fotos para definir seu avatar."`.
- [ ] **Step 3:** In login and register, replace the `MaxxRep` logo text with `<Image source={require("../../../assets/images/wordmark.png")}>` at 200 px wide, with the aspect ratio kept. The full re-skin waits for Phase 2. In `search.tsx`, the share message becomes `` `Bora treinar junto no Gymward! Me adiciona: gymward://add-friend?u=${myUsername}` ``.
- [ ] **Step 4:** Run `grep -rni "maxxrep" src app.json`. Expected: no output.
- [ ] **Step 5:** Run tsc and the Android export. Open `app/assets/icon.png` and `splash-icon.png` with the Read tool to check them visually: W centred, nothing clipped.
- [ ] **Step 6:** Commit: `feat(brand): rename to Gymward, new icon/splash/wordmark + design images`. Include `app/assets/images/` and `tools/brand-assets/`.

### Task 3: Icon component

**Files:**
- Create: `app/src/components/ui/Icon.tsx`

**Interfaces:**
- Produces: `<Icon name={IconName} size?={22} color?={theme.colors.onAccent} strokeWidth?={2} />` and `export type IconName = …`.

- [ ] **Step 1:** Collect every distinct inline `<svg>` used in `docs/design/gymward/*.dc.html`, excluding `Main` and `Prompts`.
  - Give each a kebab-case name (`home`, `dumbbell`, `trophy`, `user`, `plus`, `chevron-left`, `chevron-right`, `search`, `flame`, `play`, `check`, `drag`, `clipboard`, `lock`, …).
  - Store each as an array of `{ d }`, `{ circle }`, or `{ rect }` primitives, keeping the original `viewBox="0 0 24 24"`, linecap and linejoin.
  - For filled glyphs (like `play`), use `fill` and no stroke.
- [ ] **Step 2:** Render with `react-native-svg` (`Svg`, `Path`, `Circle`, `Rect`). Icons are decorative by default. Callers set the accessibility label on the parent button.
- [ ] **Step 3:** Run tsc. Run `grep -c "name:" src/components/ui/Icon.tsx` and compare it with the number of distinct icons found.
- [ ] **Step 4:** Commit: `feat(ui): Gymward icon set`.

### Task 4: Press layer: PressableScale, haptics, Button, Chip, Checkbox

**Files:**
- Create: `app/src/components/ui/PressableScale.tsx`, `app/src/utils/haptics.ts`, `app/src/components/ui/Chip.tsx`, `app/src/components/ui/Checkbox.tsx`
- Modify: `app/src/components/ui/Button.tsx` (rewrite, keeping the existing props working)

**Interfaces:**
- Produces:
  - `haptics.ts`: `tapLight()`, `select()`, `success()`. These wrap `expo-haptics` (`impactAsync(Light)`, `selectionAsync()`, `notificationAsync(Success)`) and swallow errors.
  - `<PressableScale variant?: "button" | "card" haptic?: "light" | "select" | "none" disabled? onPress style …PressableProps>`:
    - Press-in: scale 0.97 for `button`, 0.985 for `card`.
    - Press-out: back to 1.
    - Timing `DUR.press` with `EASE_OUT`, driven by a shared value set in `onPressIn` and `onPressOut`.
    - Under reduced motion: opacity 0.85 on press instead of scale.
    - Disabled: no feedback.
    - Fires the haptic on `onPress`.
  - `<Button title onPress variant?: "primary" | "ghost" | "dark" | "secondary" size?: "md" | "lg" loading? disabled? icon?: IconName accent?: string>`:
    - Height 52 (`md`) or 58 (`lg`), pill radius, Oxanium 700, size 15 (`md`) or 17 (`lg`).
    - `primary`: green background, onAccent text, `haptic="light"`.
    - `ghost`: transparent with a 1 px `borderStrong` border and text-coloured label.
    - `dark`: onAccent background, with label colour `accent ?? green` (the "INICIAR" button on cards).
    - `secondary`: maps to `ghost` (legacy).
    - Disabled: `elevated` background and `textMuted` label, no press.
  - `<Chip label selected? tone?: "neutral" | "blue" onPress>`:
    - Height 34, horizontal padding 13, Barlow 13.5.
    - Selected: `text` background, onAccent label, weight 700.
    - Unselected neutral: 1 px `borderStrong` border, `chipText` label.
    - Unselected blue: 1 px `blue` border, `#B7BBFA` label.
    - Colours cross-fade over `DUR.state`, using the Reanimated CSS transition (`transitionProperty: ['backgroundColor','borderColor']`).
    - Haptic: `select`.
  - `<Checkbox checked onChange? disabled?>`:
    - Box: 26 px, radius 9, 2 px border. Off: `#4A524C`. Disabled: `borderStrong`. On: green fill.
    - Check icon: opacity 0→1 over 150 ms; scale 0.6→1 over `DUR.thumb` with `EASE_OUT`. Reduced motion: opacity only.
    - Haptic: `select`.
- [ ] **Step 1:** Implement `haptics.ts` and `PressableScale` (built on `Pressable` and `Animated.View` from Reanimated).
- [ ] **Step 2:** Rewrite `Button` on `PressableScale`. Keep `loading` (an `ActivityIndicator` in the label colour).
- [ ] **Step 3:** Implement `Chip` and `Checkbox`.
- [ ] **Step 4:** Run tsc and the export. Expected: both succeed. Existing screens that use `Button` still compile.
- [ ] **Step 5:** Commit: `feat(ui): PressableScale + haptics, Button/Chip/Checkbox`.

### Task 5: State and entrance primitives

**Files:**
- Create: `app/src/components/ui/SegmentedControl.tsx`, `ProgressBar.tsx`, `TextField.tsx`, `AccentCard.tsx`, `app/src/components/ui/entering.ts`, `app/src/utils/workoutVisual.ts`
- Modify: `app/src/components/ui/Input.tsx`, which becomes a re-export alias of `TextField` with the same props (`label`, `error`, `secureTextEntry` eye toggle using `Icon`).

**Interfaces:**
- Produces:
  - `<SegmentedControl options: string[] value: number onChange(i)>`:
    - Track: `elevated`, pill.
    - Thumb: absolutely positioned and measured with `onLayout`. `translateX` over `DUR.thumb` with `EASE_OUT`.
    - Label colour changes over `DUR.state`.
    - Haptic: `select`.
    - Reduced motion: the thumb jumps.
  - `<ProgressBar progress: 0..1 trackColor? fillColor? height?=10 animateOnMount?=true>`:
    - Absolute fill child; `width` animates from 0 to `progress` over `DUR.fill` with `EASE_OUT` and a 200 ms delay, on mount only.
    - Later changes to `progress` animate over `DUR.state`.
    - Reduced motion: shows the final width immediately.
  - `<TextField label? error? …TextInputProps>`:
    - Surface pill, height 52, Barlow 16, placeholder `textMuted`.
    - Focus: green border plus a 4 px `rgba(125,244,163,0.14)` ring, transitioning over `DUR.state`. The ring is an absolute sibling, animated by opacity.
    - Error: coral border with the message below.
  - `<AccentCard color ink? radius?=30 image?: ImageSourcePropType imageStyle? children>`: coloured container with `overflow: hidden` and an optional absolutely positioned illustration.
  - `entering.ts` exports `riseIn(index = 0)` and `popIn(index = 0)`, both Reanimated layout-animation builders:
    - `riseIn`: `FadeInDown` with a 10 px offset, `DUR.enter`, `EASE_OUT`.
    - `popIn`: `ZoomIn`-style from scale 0.94 with opacity, `DUR.pop`.
    - Stagger: delay `min(index, 6) * 50` ms.
    - Both call `.reduceMotion(ReduceMotion.System)`.
  - `workoutVisual(index: number): { color: string; ink: string; image: ImageSourcePropType }`: cycles blue → coral → sage with the inks `#22264A` / `#4A1F1E` / `#1F2E24` and `workout-{blue,coral,sage}.jpg`. Handles negative or out-of-range indexes with a positive modulo.
- [ ] **Step 1:** Implement each component per its Interfaces entry.
- [ ] **Step 2:** Run tsc and the export. Expected: both succeed.
- [ ] **Step 3:** Commit: `feat(ui): SegmentedControl, ProgressBar, TextField, AccentCard, entering presets`.

### Task 6: Floating tab bar and the `/dev-ui` QA screen

**Files:**
- Create: `app/src/components/ui/FloatingTabBar.tsx`, `app/src/app/dev-ui.tsx`
- Modify: `app/src/app/(tabs)/_layout.tsx`, `app/src/app/_layout.tsx` (only if the Stack needs the route registered)

**Interfaces:**
- Consumes: `PressableScale`, `Icon`, every primitive from Tasks 4 and 5.
- Produces: `FloatingTabBar` (an Expo Router `BottomTabBarProps` renderer). The exported constant `TAB_BAR_SPACE = 56 + 12 + 22` is bottom padding that tab screens add to their scroll content, plus `insets.bottom`.
- [ ] **Step 1:** Build `FloatingTabBar` as drawn in `Home.dc.html`:
  - Container: absolute, centred, `bottom: 22 + insets.bottom`, `elevated` background, pill radius, 6 px padding, 8 px gap.
  - Shadow: `0 10 30 rgba(0,0,0,0.5)`, with `elevation` on Android.
  - Buttons: 56 px circles. Active: green fill. Inactive: `text` (#F4F6F4) fill. Icon `onAccent` at 22.
  - Order and icons: home/`home`, workouts/`dumbbell`, social/`trophy`, profile/`user`, with `accessibilityLabel`s Início / Meu Treino / Social / Perfil and `accessibilityState={{ selected }}`.
  - Switching tabs has no animation. The active fill changes instantly. Press feedback comes only from `PressableScale` with `haptic="select"`.
- [ ] **Step 2:** In `(tabs)/_layout.tsx`, use `tabBar={(p) => <FloatingTabBar {...p} />}`. Remove the Ionicons and the label styling. Set `animation: "none"`. Add `TAB_BAR_SPACE + insets.bottom` bottom padding to the scroll containers of the four tab screens: one style line each.
- [ ] **Step 3:** Build `dev-ui.tsx`, a dev-only gallery (it returns `null` unless `__DEV__`) that shows:
  - every Button variant, including disabled;
  - Chips, neutral and blue;
  - a Checkbox toggle;
  - a SegmentedControl;
  - a ProgressBar at 0.56 with a "remount" button;
  - a TextField, normal and error;
  - an AccentCard per `workoutVisual(0..2)`;
  - a `riseIn` list of 5 rows with a "replay" button;
  - every `Icon` in a grid.

  It is reachable at `gymward://dev-ui`.
- [ ] **Step 4:** Run tsc and the export. Expected: both succeed.
- [ ] **Step 5:** Commit: `feat(ui): floating pill tab bar + dev-ui gallery`.
- [ ] **Step 6 (user, on device):** Open `gymward://dev-ui`. Check Review Focus items 3–5 (rapid taps, reduced motion on, tab bar above the gesture area) and that every tab screen's last item clears the bar.

---

## Outcome (2026-11-26)

Executed via subagent-driven development, commits `24b69e8`→`f4311d7` on master. tsc + Android export pass; **device QA (Task 6 Step 6) owed by the user**. `/dev-ui` in Expo Go: long-press the Profile title (dev only).

**Carry into Phase 2/3** (deferred minors from reviews):
- Chip: label turns dark before bg fades in; 400→700 weight shifts width on toggle.
- Text: add a tabular-nums option (timer/XP/stats); `display` + weight 400 maps to Oxanium 700.
- Icon default colour is `onAccent` (invisible on ground) — pass colour or change default.
- Tokenize `#4A524C` (Checkbox off border) and `#B7BBFA` (Chip blue label).
- hitSlop on Checkbox (26) and Chip (34); TextField eye toggle → PressableScale.
- Button `dark` variant has no haptic (spec: light haptic on primary CTAs).
- AccentCard `ink` prop unused — use or drop in Phase 3.
- TextField fixed 52 height + marginBottom, no containerStyle / multiline.
- ProgressBar reveal runs once per mount — mount only after data loads.
- Reduced-motion is read once by Reanimated; changing the OS setting needs an app restart.
- Android 12+ splash masks icon to a circle — revisit wordmark splash on first dev/EAS build.
- Trivial: `as Def` cast in Icon.tsx; render.mjs mask regex silent on SVG changes; tab labels duplicated in TABS and _layout.
