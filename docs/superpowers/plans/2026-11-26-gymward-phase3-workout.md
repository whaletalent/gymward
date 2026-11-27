# Gymward Phase 3: Workout Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Load the `animate-expo` skill before any motion code, and the `gestures` skill for the drag task.

**Goal:** Re-skin the workout flow (Meu Treino, Adicionar exercícios, Editor, Detalhe do exercício, Sessão, Descanso, Resumo) to its artboards with the Phase 1–2 primitives. Behaviour stays the same except for the two Rest/Finish changes the spec decided.

**Architecture:** Each screen keeps its hooks, stores (`activeWorkoutStore`, `workoutDraftStore`) and navigation, and swaps its JSX and styles for the shared primitives. Session-only pieces live in `app/src/components/session/`. Rest stays a full-screen state rendered by the Session screen, as drawn.

**Tech Stack:** Expo 54, RN 0.81, Reanimated 4.1.7, Gesture Handler, react-native-draggable-flatlist, react-native-svg, expo-haptics, and the Phase 1–2 primitives.

**Spec:** `docs/superpowers/specs/2026-11-26-gymward-redesign-design.md`, sections "Decisions" (Rest vs Finish, Achievements) and "Screens / Phase 3". Artboards: `docs/design/gymward/{Workouts,AddExercises,Editor,Exercise,Session,Rest,Summary}.dc.html`. **Where this plan's text and an artboard differ, the artboard wins.**

## Global Constraints

The Phase 2 constraints all still apply (`docs/superpowers/plans/2026-11-26-gymward-phase2-access-home.md`). Summary:
- **Verification:** `cd app && npx tsc --noEmit` exits 0, and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds.
- **Colours:** use `theme.colors` only. If a colour is missing, add a token first.
- **CSS transitions:** use only the typed constants in `theme/motion.ts`. Never pass `"cubic-bezier(...)"` strings.
- **Animation:** animate only transform and opacity, plus `width` on an absolutely positioned leaf. Honour reduced motion. Keep motion on the UI thread: no per-frame `setState`, no core `Animated`.
- **Entrances:** no entrance animation on the tab root (Meu Treino). Occasional screens may use `riseIn(i)` on at most 6 main blocks.
- **Behaviour:** identical except where the spec decided otherwise. Same mutations, same validation strings, same navigation, same drag-to-reorder persistence, same ghost target weight, same "✓ vazio aceita o alvo", same cardio rows, same PR detection, same finish RPC.
- **Data:** do not invent data the app doesn't have. Artboard elements with no backing data (for example the weekday chips "Seg/Qui" on workout cards) are **omitted**.
- **Copy and commits:**
  - Copy is pt-BR. Bold text goes through the app `Text`.
  - Commit on master as Luan, with no signatures.

## Review Focus

1. **Drag-to-reorder still persists.** Long-press lifts a card (scale 1.02, deeper shadow, light haptic); release snaps back with a spring and calls `reorder_workouts` as today. The card's press-to-start must not fire during a drag. → Task 1.
2. **Last set of the workout:** completing it does **not** start Rest. On the last exercise, "Próximo →" becomes "Finalizar" (green, same style). No path should leave the user unable to reach Finalizar, including when the last exercise is cardio or the user completes sets out of order. → Task 5.
3. **Rest countdown keeps time when the app is backgrounded or the JS thread is busy.** The ring animates on the UI thread from the remaining time; the remaining time comes from a start timestamp, not a decrementing counter. "Pular" stops it immediately. → Task 5.
4. **Long and empty data:** long exercise and workout names truncate, and a workout with 0 exercises still renders. The AddExercises footer CTA stays disabled with 0 selected. An exercise with no image shows the placeholder. → Tasks 1–4.
5. **Summary under reduced motion:** the staggered rise and pop become opacity only, and any XP count-up shows the final number immediately. → Task 6.

---

### Task 1: Meu Treino (workouts tab)

**Files:**
- Modify: `app/src/app/(tabs)/workouts.tsx`, `app/src/components/WorkoutCard.tsx` (rewritten to the artboard card)

**Interfaces:**
- Consumes: `workoutVisual(index)`, `AccentCard`, `Button` (`dark`, `accent` = the card's colour, as drawn: INICIAR text in the card colour), `Icon` (`drag`, `plus`), `PressableScale`, `useTabBarSpace()`, and `workoutKcal` as today.
- Produces: `<WorkoutCard workout index drag? isActive? onStart onPress />`.
  - Height 196, radius 30, coloured by `workoutVisual(index)`.
  - The illustration tile is 128 px wide, inset 14.
  - Name: display 700, size 18, `numberOfLines={2}`.
  - Meta line: "<n> exercícios · ≈ <kcal> kcal", where the kcal part is shown only when kcal is known.
  - Drag-handle icon in the card's ink colour, top-right.
  - "INICIAR" `dark` button at the bottom.
- [ ] **Step 1:** Rebuild `workouts.tsx` to match `Workouts.dc.html`:
  - Title "Meu Treino" with a "Novo treino" primary pill (`plus` icon).
  - Helper line "Segure e arraste para reordenar a rotação."
  - The draggable list. Keep `DraggableFlatList` and the reorder mutation.
  - Keep the empty state and `startNew()`.
- [ ] **Step 2:** Drag feel (`gestures` skill):
  - While `isActive`, the card scales to 1.02 and its shadow layer's opacity rises. Use `ScaleDecorator`, or animate it with Reanimated.
  - `tapLight()` fires on drag start.
  - Release snaps back with a spring `{ duration: 400, dampingRatio: 0.8 }`.
  - Under reduced motion there is no scale.
- [ ] **Step 3:** Run tsc and the export. Commit: `feat(workouts): Gymward Meu Treino list`.

### Task 2: Adicionar exercícios

**Files:**
- Modify: `app/src/app/workout/add-exercises.tsx`. Modify `app/src/components/BodyMap.tsx` only if the artboard's chip row replaces it (see Step 1).

**Interfaces:**
- Consumes: `TextField` (search, `prefix` unused, with a `search` icon as drawn), `Chip` (`tone`), `Checkbox`, `PressableScale` (`card`), `ExerciseImage`, `Button`, `Icon`.
- [ ] **Step 1:** Rebuild to match `AddExercises.dc.html`:
  - Back button and title.
  - Search field.
  - "Toque em um músculo" with a wrap of muscle `Chip`s. The artboard draws chips, not a body diagram. Map them to the same `MuscleGroup` filter values the current `BodyMap` uses, with the same toggle-off semantics.
  - Exercise rows: the checkbox and row are tappable together, via the non-interactive `Checkbox` inside a `PressableScale`. Each row has a 52 px image tile, name and meta, and a chevron button to the exercise detail.
  - Exercises already in the workout show as locked: 55% opacity, disabled.
  - The selected row border fades to green.
  - Sticky gradient footer: the count ("<n> selecionado(s)") and the CTA. The CTA is "Adicionar (<n>)" in green, or "Selecione exercícios" disabled.
  - Keep `workoutDraftStore` selection semantics and navigation exactly.
- [ ] **Step 2:** `BodyMap.tsx`: if the chips fully replace it, delete it once grep confirms it has no other callers. Otherwise leave it.
- [ ] **Step 3:** Run tsc and the export. Commit: `feat(workout): Gymward add-exercises selection`.

### Task 3: Editor de treino

**Files:**
- Modify: `app/src/app/workout/create.tsx`. Create `app/src/components/workout/Stepper.tsx` if the existing steppers are local.

**Interfaces:**
- Consumes: `TextField` (rounded), `PressableScale`, `Button`, `Icon`, `ExerciseImage`.
- Produces: `<Stepper value onChange step min max label unit? />`. It has 44 px circular −/+ `PressableScale` buttons with a `select` haptic, and a tabular display value. Long-press repeat is not required.
- [ ] **Step 1:** Rebuild to match `Editor.dc.html`:
  - Back button and the title "Editar treino" (or the creation title the app uses today).
  - The "Nome do treino" field.
  - "Exercícios (<n>)" with the "+ Adicionar exercícios" action.
  - Per-exercise cards with steppers: sets, reps, rest and weight (kg), or minutes for cardio. Cards for exercises not being edited collapse to a "4x10 · 60s" summary row, as drawn. Expand and collapse with a layout transition: Reanimated `LinearTransition` with duration 240 and `EASE_OUT`, honouring reduced motion.
  - Remove action as today.
  - Sticky "Salvar treino" primary large button.
  - Keep `save_workout` and all draft logic unchanged.
- [ ] **Step 2:** Run tsc and the export. Commit: `feat(workout): Gymward workout editor`.

### Task 4: Detalhe do exercício

**Files:**
- Modify: `app/src/app/exercise/[id].tsx`

**Interfaces:**
- Consumes: `AnimatedExerciseImage` (kept as is), `Chip` (read-only tags), `Text`, `PressableScale` (back), `useAssessment` and kcal helpers as today.
- [ ] **Step 1:** Rebuild to match `Exercise.dc.html`:
  - Image hero (`AnimatedExerciseImage`) with the back button overlaid.
  - The name and level.
  - Tag chips: muscles, equipment and category, non-interactive.
  - "Gasto calórico (estimativa)" card with the kcal per rep and per set lines (kcal per minute for cardio) and the footnote.
  - "Instruções", then "Dicas" as bullets, only when the data has tips.
  - `riseIn` on the blocks.
  - Keep data and the no-assessment fallback as today.
- [ ] **Step 2:** Run tsc and the export. Commit: `feat(exercise): Gymward exercise detail`.

### Task 5: Sessão + Descanso

**Files:**
- Modify: `app/src/app/workout/session.tsx`, `app/src/components/SetRow.tsx`, `app/src/components/CardioRow.tsx`, `app/src/components/Toast.tsx`, `app/src/stores/activeWorkoutStore.ts` (only if Step 3 needs a timestamp)
- Replace: `app/src/components/RestTimer.tsx` with `app/src/components/session/RestScreen.tsx`. Delete RestTimer once it has no callers.
- Create: `app/src/components/session/ExerciseTabs.tsx` (the horizontal exercise switcher drawn at the top of `Session.dc.html`)

**Interfaces:**
- Produces: `<RestScreen totalSeconds startedAt nextLabel onSkip onDone />`.
  - Full screen, as in `Rest.dc.html`: the "DESCANSO" label, a 290 px ring, the remaining mm:ss (tabular, display 800), "de m:ss", the "A seguir" card with the next set label ("S3 · 60 kg × 12", or the next exercise name), and a "Pular" button.
  - The ring is an SVG circle whose `strokeDashoffset` is driven by a shared value, `withTiming(0, { duration: remainingMs, easing: Easing.linear })`. Remaining time is computed from `startedAt`, so backgrounding doesn't drift.
  - The mm:ss text updates once per second. A 1 Hz `setState` is acceptable; per-frame updates are not.
  - Calls `onDone` at 0, with a `success()` haptic.
  - Reduced motion: no ring sweep; the ring jumps once per second.
- Produces: `<Toast />` restyled as drawn (the PR toast at the top of `Rest.dc.html`).
  - Slides in from the top over 400 ms with `EASE_OUT` (translateY from −(height + 56) to 0).
  - Opacity only under reduced motion.
  - Same props as today.
- Produces: `SetRow` and `CardioRow` match the artboard's set table: "Série | Peso | Reps", tabular numbers.
  - Completing a set crossfades the row background and border over `DUR.state`, and the ✓ check pops (Checkbox-like: opacity, plus scale 0.6→1 over `DUR.thumb`).
  - A `success()` haptic fires on completion.
  - Keep the ghost target placeholder and "✓ vazio aceita o alvo".
- [ ] **Step 1:** Rebuild `session.tsx` to match `Session.dc.html`:
  - Exercise image header.
  - Workout title and the `ExerciseTabs` switcher.
  - The current exercise name and its "4x12 @ 60 kg — 90s descanso" line.
  - The set table.
  - The bottom nav "← Anterior / Próximo →".
- [ ] **Step 2 (spec decision, Rest vs Finish):** In `handleCompleteSet`, after the set completes, start Rest **only if** at least one incomplete set remains in the whole session. On the last exercise, the "Próximo →" button becomes **"Finalizar"** (green primary, same position and size) and calls `handleFinish`. The old "FINALIZAR TREINO" button goes away. Finalizar must stay reachable while rest is not running.
- [ ] **Step 3:** Rest renders `RestScreen` full-screen while `store.isResting`, replacing the overlay `RestTimer`. Store `restStartedAt` (`Date.now()`) in the store with `startRest` if it isn't stored already. The PR toast renders above Rest and above the session.
- [ ] **Step 4:** Run tsc and the export. Run `grep -rn "RestTimer" app/src` and expect no results. Commit: `feat(session): Gymward session + full-screen rest, finish on last exercise`.

### Task 6: Resumo do treino

**Files:**
- Modify: `app/src/components/WorkoutSummary.tsx`. `StatBlocks.tsx` changes only if Summary is its only consumer; check with grep.

**Interfaces:**
- Consumes: `riseIn(i)`, `popIn(i)`, `success()`, `AccentCard`, `Button`, `Text` (tabular), and the `summary.webp` image.
- [ ] **Step 1:** Rebuild to match `Summary.dc.html`:
  - Hero with `summary.webp` and "Treino concluído!" plus the workout name.
  - Stat tiles: minutes, sets, volume kg, and ≈ kcal estimate.
  - XP breakdown lines with "+N".
  - The "Subiu de nível" card (Level a → b), shown only when the level went up.
  - Unlocked achievements as tier-tinted tiles. The icon is the emoji from `achievements.icon`; this is the spec decision. The tier colour comes from new tokens `tierBronze`, `tierSilver`, `tierGold` and `tierPlatinum`, which replace the hexes in `AchievementGrid`'s `TIER_BORDER`. Update AchievementGrid to use the tokens.
  - "Fechar".
  - Keep all data sources and the close navigation.
- [ ] **Step 2:** Motion:
  - Stat tiles and lines use `riseIn(i)` in order.
  - The level-up card and achievement tiles use `popIn(i)` after the rises.
  - `success()` fires once on mount.
  - XP total count-up, only if drawn: a UI-thread animated value. Use Reanimated `useDerivedValue` with a text-rendering approach that doesn't `setState` per frame, or skip the count-up and show the final number. Under reduced motion it shows the final number.
- [ ] **Step 3:** Run tsc and the export. Commit: `feat(session): Gymward workout summary`.

---

## Outcome (2026-11-26)

Executed via subagent-driven development, commits `1105161`→`a2011dc` on master. tsc + Android export pass; **device QA owed by the user**.

Decided during execution:
- Editor expand/collapse has no height animation, only the body fade. A layout transition inside DraggableFlatList cells would leave gaps or overlap neighbours.
- "Desfazer série" from the artboard is not implemented, because the store has no un-complete action.
- AddExercises chips have a blue outline for muscle groups that are already in the workout draft.
- The XP total on Summary is a static number with a pop. The Fabric `text` count-up could not be verified without a device.
- The session store resets on unmount, guarded by sessionId, and on mount. Exiting asks for confirmation.
- Editor → Adicionar now returns to the same editor (`from=editor`), so two editors no longer stack.

**Carry into Phase 4** (deferred minors):
- Race: leaving a session while `startSession` is in flight and quickly starting another can wipe the newer one. Use a cancellation check before the store `set`.
- iOS swipe-back and Android hardware back leave a session without the confirm.
- Reordering is not optimistic, so the list snaps back until the refetch arrives.
- A failed `recordSet` gives the user no feedback (pre-existing).
- "A seguir" reads from the displayed exercise, not the completed one.
- Achievements on Summary pop together. The toast hold restarts on relayout.
- Exercise detail: back button background is `elevated` vs `ground` in the artboard; the not-found state spins forever.
- Decimal weights (62.5) can't be typed in SetRow, CardioRow and the editor (pre-existing).
- `theme/index.ts` has a misplaced xpTrack comment.
