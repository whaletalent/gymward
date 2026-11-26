# Gymward Phase 2: Access and Home Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Load the `animate-expo` skill before any motion code.

**Goal:** Re-skin Login, Register, Username, Home, and Assessment to their artboards, using the Phase 1 primitives, with all behaviour unchanged.

**Architecture:** Each screen keeps its hooks, state, validation, and navigation, and swaps only its JSX and styles for the Phase 1 primitives (`app/src/components/ui/*`). Task 1 closes the gaps in those primitives that these screens need. Home's pieces become small components in `app/src/components/home/`.

**Tech Stack:** Expo 54, RN 0.81, Reanimated 4.1.7, Expo Router, plus the Phase 1 primitives.

**Spec:** `docs/superpowers/specs/2026-11-26-gymward-redesign-design.md`. Artboards: `docs/design/gymward/{Login,Register,Username,Home,Assessment}.dc.html`. Read each screen's artboard markup as its visual spec.

## Global Constraints

Everything in Phase 1's Global Constraints still applies (`docs/superpowers/plans/2026-11-26-gymward-phase1-foundation.md`). In particular:
- Verification: `cd app && npx tsc --noEmit` exits 0 and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds.
- Colours come only from `theme.colors`. Never write a new hex in a screen. Add a token first if one is missing.
- Reanimated CSS transitions use the typed constants in `theme/motion.ts`. **Never** use a `"cubic-bezier(...)"` string, because it throws at runtime.
- Animate only transform and opacity. Honour reduced motion.
- No entrance animation on tab roots (Home). Occasional screens (auth, username, assessment) may use `riseIn(i)` on their main blocks, at most 6 staggered items.
- Behaviour must stay identical: same hooks, same mutations, same validation messages, same navigation targets.
- Copy is pt-BR and is taken verbatim from the artboard where the artboard has text. Where the app shows dynamic data, the app's data wins over the artboard's sample text.
- Commit on master with `git -c user.name=whaletalent -c user.email=40327368+whaletalent@users.noreply.github.com`. No signatures.

## Review Focus

1. **Keyboard covering inputs** on Login, Register, and Assessment on small Android screens: keep or add `KeyboardAvoidingView` / scroll so that the focused field and the submit button stay reachable. → Tasks 2, 3, 5.
2. **Long dynamic text:** a long display name in the Home greeting ("FALA, <NOME>!"), or a long workout name in the next-workout card, must truncate (`numberOfLines`) and never push the kcal badge or the streak chip off screen. → Task 4.
3. **Empty and loading states on Home:** no workouts (keep the existing CTA), stats still loading (no XP bar animating from a wrong value; mount the bar only once data exists), and no weight in the assessment (no kcal badge). → Task 4.
4. **Username availability states:** checking, available, taken, invalid format, and the server-error path must all render distinctly and keep Save disabled exactly as today. → Tasks 2 and 3.
5. **Fonts on Android:** bold text must go through `Text` (weight → family), never a raw RN `Text` with `fontWeight`. → All tasks.

---

### Task 1: Primitive follow-ups needed by Phase 2

**Files:**
- Modify: `app/src/components/ui/Text.tsx`, `TextField.tsx`, `Button.tsx`, `Chip.tsx`, `Checkbox.tsx`, `app/src/theme/index.ts`
- Modify: `app/src/app/dev-ui.tsx` (show the new TextField states)

**Interfaces:**
- Produces:
  - `<Text tabular?: boolean>`, which adds `fontVariant: ["tabular-nums"]`. `display` with weight `400` or `normal` maps to Oxanium 500, not 700.
  - `<TextField containerStyle?: StyleProp<ViewStyle> prefix?: string status?: { tone: "ok" | "error" | "muted"; text: string }>`:
    - `prefix` renders a muted `@` (or any string) inside the field, before the input.
    - `status` renders a line under the field: green for `ok`, coral for `error`, `textSecondary` for `muted`. `error` keeps its current behaviour and wins over `status`.
    - The eye toggle becomes a `PressableScale` with `hitSlop` 8.
  - `Button` `dark` variant gets `haptic="light"`.
  - `Chip` and `Checkbox` get `hitSlop` so the touch target reaches 44 px.
  - New tokens `theme.colors.checkOff = "#4A524C"` and `theme.colors.blueLabel = "#B7BBFA"` replace the literals in Checkbox and Chip.
- [ ] **Step 1:** Implement the changes listed under Interfaces.
- [ ] **Step 2:** In `dev-ui`, add TextField rows that show `prefix="@"` and each of the three `status` tones.
- [ ] **Step 3:** Run tsc and the export. Run `grep -n "#4A524C\|#B7BBFA" app/src/components` and expect matches only in `theme/index.ts`.
- [ ] **Step 4:** Commit: `feat(ui): Text tabular, TextField prefix/status/containerStyle, primitive polish`.

### Task 2: Login and Register

**Files:**
- Modify: `app/src/app/(auth)/login.tsx`, `app/src/app/(auth)/register.tsx`, `app/src/app/(auth)/_layout.tsx` (ground background only)
- Create: `app/src/components/auth/AuthHero.tsx`

**Interfaces:**
- Consumes: `TextField` (`prefix`, `status`), `Button` (`primary`, `size="lg"`), `Text`, `riseIn`.
- Produces: `<AuthHero image: ImageSourcePropType height?: number>`. This is the top illustration block drawn in the Login and Register artboards: the image with rounded bottom corners, using the radius and height from the artboard, plus the `wordmark.png` where the artboard places it.
- [ ] **Step 1:** Rebuild `login.tsx` to `Login.dc.html`:
  - `AuthHero` with `login.jpg`, the tagline "Sua jornada fitness começa aqui", Email and Senha `TextField`s, an "Entrar" primary large button, and the "Não tem conta? Cadastre-se" link.
  - Keep the auth store calls, the error display, and the loading state.
- [ ] **Step 2:** Rebuild `register.tsx` to `Register.dc.html`:
  - `AuthHero` with `register.webp`, the title "Criar conta" with its subtitle, and the Nome, Username (`prefix="@"`), Email, and Senha fields.
  - The username `status` reuses today's states: available = `ok` "Disponível ✓", taken = `error`, checking or format hint = `muted`.
  - Keep today's debounce, `isUsernameAvailable`, and the disabled rules.
- [ ] **Step 3:** Apply `riseIn(i)` to the hero, the title block, the fields group, and the button. The stagger is capped by `riseIn` itself.
- [ ] **Step 4:** Check Review Focus 1: wrap the form in `KeyboardAvoidingView` (`behavior` = padding on iOS, height on Android) plus a `ScrollView` with `keyboardShouldPersistTaps="handled"`.
- [ ] **Step 5:** Run tsc and the export. Run `grep -n "fontWeight" app/src/app/(auth)`; every hit must be inside a style passed to the app's `Text`.
- [ ] **Step 6:** Commit: `feat(auth): Gymward login + register`.

### Task 3: Username

**Files:**
- Modify: `app/src/app/friends/username.tsx`

**Interfaces:**
- Consumes: `AuthHero` (Task 2) or a plain `Image` of `username.webp` as drawn, plus `TextField` with `prefix` and `status`, and `Button`.
- [ ] **Step 1:** Rebuild the screen to `Username.dc.html`:
  - Title "Seu username" with the @ accent and the explainer copy.
  - The field with `prefix="@"`. Status: taken = `error` "Já está em uso", rule hint = `muted` "3-20 caracteres: letras minúsculas, números e _", available = `ok`.
  - A "Salvar" primary large button.
  - The `username.webp` illustration where the artboard places it.
  - Keep `useMyUsername`, `useSetUsername`, and the availability logic exactly as they are.
- [ ] **Step 2:** Apply `riseIn` on the main blocks and keyboard handling as in Task 2.
- [ ] **Step 3:** Run tsc and the export. Commit: `feat(friends): Gymward username screen`.

### Task 4: Home

**Files:**
- Modify: `app/src/app/(tabs)/home.tsx`, `app/src/hooks/useWorkouts.ts` (`useNextWorkout` also returns `nextIndex: number`, the position of `nextWorkout` in the workouts list, or `0`)
- Create: `app/src/components/home/HomeHeader.tsx`, `XPHeroCard.tsx`, `NextWorkoutCard.tsx`
- Modify: `app/src/components/AssessmentReminderCard.tsx` (restyle to the artboard's sage-icon row)
- Do **not** modify `XPBar.tsx` or `WorkoutCard.tsx`. Profile and Workouts still use them until Phases 3 and 4.

**Interfaces:**
- Consumes: `useUserStats`, `useWeekProgress`, `levelProgress` (as `XPBar` uses them today), `useAuthStore` profile (avatar and name), `Avatar`, `useNextWorkout`, `workoutVisual`, `workoutKcal` (as `WorkoutCard` uses it), `AccentCard`, `ProgressBar`, `Button` (`dark`), `PressableScale`, `Icon`, `Text` (`display`, `tabular`).
- Produces:
  - `<HomeHeader />`: a 52 px avatar (the existing `Avatar` component), "FALA, <PRIMEIRO NOME>!" in Oxanium 700 22 uppercase with `numberOfLines={1}`, the subtitle "Bora treinar?", and a streak chip (`surface` pill, coral `flame` icon plus "<n> sem") that shows only when the streak is above 0.
  - `<XPHeroCard />`: yellow `AccentCard`, height 176, radius 30. It contains the "Progresso" label, "Level N" (display 800, 30), "Esta semana: x/3 treinos", a `ProgressBar` (ink track `rgba(14,15,14,0.14)` as a token, ink fill) and "a / b XP" (tabular), all in a left column at most 200 px wide, and `hero-athlete.webp` absolutely positioned on the right as drawn. It renders a skeleton-free placeholder of the same height while stats load, and mounts the `ProgressBar` only once data exists.
  - `<NextWorkoutCard workout index onStart />`:
    - Container: `AccentCard` coloured by `workoutVisual(index)`, height 300.
    - Name: two lines, display 700 22, `numberOfLines={2}`.
    - "<n> exercícios · estimativa".
    - kcal badge: a 64 px circle with a light fill, a 5 px ink border, and "<kcal>" over "kcal"; shown only when kcal is not null.
    - Exercise list: the first 3 as "Nome — SxR", plus "+N mais".
    - "INICIAR" `Button variant="dark"` with the `play` icon, offset 140 px left as drawn.
    - Illustration: the `workoutVisual` image in a 128×168 rounded tile, bottom-left.
- [ ] **Step 1:** Add `nextIndex` to `useNextWorkout`. Add the `xpTrack` token.
- [ ] **Step 2:** Build the three components and the reminder-card restyle to `Home.dc.html`.
- [ ] **Step 3:** Recompose `home.tsx` as header → XP hero → reminder (when the assessment is incomplete, using today's condition) → "Próximo treino" heading with a "Ver todos" link to `/(tabs)/workouts` → `NextWorkoutCard`, or today's empty-state CTA (`startNew()` and then the editor, unchanged). Keep `useTabBarSpace()` padding. No entrance animations; only the XP fill runs on mount.
- [ ] **Step 4:** Check Review Focus 2 and 3 by reading the code: truncation, no badge without kcal, empty and loading states.
- [ ] **Step 5:** Run tsc and the export. Commit: `feat(home): Gymward home dashboard`.

### Task 5: Assessment

**Files:**
- Modify: `app/src/app/assessment.tsx`

**Interfaces:**
- Consumes: `TextField`, `SegmentedControl` (sex: Masculino / Feminino), `Chip` (activity, goal, experience, posture, with the same single, toggle and multi semantics as today), `Button`, `Text`, `riseIn`.
- [ ] **Step 1:** Rebuild to `Assessment.dc.html`:
  - Header with a back button (`PressableScale` circle with `chevron-left`, 44 px, `surface`) and the title "Avaliação física".
  - The privacy explainer copy.
  - Peso and Altura `TextField`s side by side, then Nascimento (keep today's DD/MM/AAAA input and validation).
  - Sexo biológico as a `SegmentedControl`.
  - The chip groups, each with the artboard's section label.
  - A sticky "Salvar" primary large button at the bottom, using the artboard's gradient footer as drawn and a `ground` fade.
  - Delete the local `Chip` function in favour of `ui/Chip`. Keep `useAssessment` and all validation and error strings unchanged.
- [ ] **Step 2:** Keyboard handling as in Task 2. `riseIn` on the first 4 blocks only.
- [ ] **Step 3:** Run tsc and the export. Commit: `feat(assessment): Gymward assessment form`.

---

## Outcome (2026-11-26)

Executed via subagent-driven development, commits `5f4e6ff`→`eb5cc1e` on master. tsc + Android export pass; **device QA owed by the user**. Artboards overrode plan text where they differed (Register header is a yellow AccentCard + back button; Assessment uses accent chips per group, goal tiles, rounded fields; SegmentedControl thumb is light #F4F6F4 app-wide).

**Carry into Phase 3/4** (deferred minors):
- A shared `FormScreen` wrapper to unify safe-area and keyboard handling (Login has no insets, Register top only, Username and Assessment add bottom inset above the iOS keyboard).
- Username status is derived from `available === null && !checking`, which gives a one-frame "Não foi possível verificar" flash; use an explicit `checkFailed` state. There is also a pre-existing stale frame of the previous availability.
- Home: "Ver todos" shows in empty and loading states; a brief "0/3" week flash; hero image radius.
- Assessment: the fade overlaps the last ~16px of scroll; md chip selected weight is 700 vs the artboard's 600.
- Small fidelity gaps: Login field 54 vs 52, Register subtitle #3A3A2A vs inkYellow.
- Plus the Phase 1 deferred list, except the items Phase 2 resolved: tabular nums, hitSlop, tokens, dark-button haptic, eye toggle, AccentCard resize mode.
