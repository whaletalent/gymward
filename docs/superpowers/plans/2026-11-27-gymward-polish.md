# Gymward Polish + Duplicate-Set Fix Plan

**Goal:** Close the last open items of the Gymward redesign. That means the duplicate `session_sets` bug, plus the deferred polish minors listed in the "Outcome" sections of the phase 1–4 plans and the follow-ups plan.

**Approved by the user:** 2026-11-27 ("vamos fazer então").

## Global Constraints

- **Verification:**
  - `cd app && npx tsc --noEmit` exits 0, and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds.
  - SQL is smoke-tested through `docker exec -i supabase_db_maxxrep psql -U postgres -d postgres`.
- **Database:**
  - Apply new migrations only with `cd supabase && supabase migration up --local`.
  - Never run `supabase db reset`.
  - Never call RPCs as `anon`.
- **Code rules:**
  - Colours come only from theme tokens.
  - CSS transitions use only the typed constants in `theme/motion.ts`. Never use `"cubic-bezier()"` strings.
  - Honour reduced motion. Animate only transform and opacity. No per-frame `setState`.
  - Copy is pt-BR.
  - The artboards in `docs/design/gymward/` win over plan text.
- **Commits:** commit on master as Luan, with no signatures.

## Task A: Idempotent set save (done by the controller)

- Add a migration with a unique index on `session_sets (session_id, exercise_id, set_number)`. There are 0 duplicate rows today, which was checked before writing this plan.
- Change `recordSet` to an upsert with `onConflict: "session_id,exercise_id,set_number"`, so that a re-tap after an ambiguous timeout updates the row instead of duplicating it.

## Task B: Social + Profile polish

Files: `app/src/app/(tabs)/profile.tsx`, `app/src/app/(tabs)/social.tsx`, `app/src/app/add-friend.tsx`, `app/src/hooks/useSocial.ts`, and the layouts or `username.tsx` that still use `theme.colors.background`.

1. **Profile loading:**
   - The screen doesn't pop in until its stats are ready. Gate the entrance on the data, or show stable placeholders.
   - The achievements count shows no "0/n" while loading.
2. **Podium:** it marks the current user, using the same "you" treatment the list rows use.
3. **add-friend.tsx:** show `mutationErrorMessage(e)` instead of the raw `e.message`.
4. **Social mutation retries:** social mutations use `retry: 0` or `retry: 1`, so a failure surfaces fast instead of staying pending for about 7 s.
5. **Leftover colours:** replace the `theme.colors.background` leftovers with `theme.colors.ground`.

## Task C: Access + Home polish

Files: a new `app/src/components/ui/FormScreen.tsx`, `(auth)/login.tsx`, `(auth)/register.tsx`, `username.tsx`, `assessment.tsx`, and `(tabs)/index.tsx` (Home).

1. **FormScreen:**
   - Add a `FormScreen` wrapper (safe-area top and bottom, plus keyboard avoiding, plus a ScrollView with `keyboardShouldPersistTaps="handled"`).
   - Use it in Login, Register, Username and Assessment.
   - Keep each screen's current look: Login's hero still bleeds to the top edge, as it does today.
2. **Username:**
   - Add an explicit `checkFailed` state, so the one-frame "Não foi possível verificar" flash goes away.
   - Clear the stale availability whenever the input changes.
3. **Home:**
   - Hide "Ver todos" while loading and when the list is empty.
   - Don't flash "0/3" for the week before the data loads.
   - Check the hero image radius against the artboard.
4. **Assessment:**
   - The bottom fade must not cover the last content. Add a bottom padding equal to the fade height.
   - The md chip selected weight is 600, per the artboard.
5. **Fidelity:**
   - The Login field height is 52.
   - The Register subtitle uses the `inkYellow` token.

## Task D: Session, Summary and UI-kit polish

Files: `app/src/components/WorkoutSummary.tsx`, `app/src/app/workout/session.tsx`, `app/src/stores/activeWorkoutStore.ts`, the toast component, `app/src/components/ui/Chip.tsx`, `app/src/app/exercise/[id].tsx`, `app/src/theme/index.ts`, and `app/src/app/(tabs)/_layout.tsx` together with `FloatingTabBar.tsx` (the duplicated tab labels).

1. **Summary achievements:**
   - Stagger them at about 60 ms each, with the cap the `choreograph` skill gives.
   - Under reduced motion they appear at once.
2. **Toast:** the hold timer must not restart on relayout. Key it to the toast id or the mount, not the layout.
3. **"A seguir":** it reads from the exercise just completed, not from the one displayed.
4. **`startSession` race:** add a cancellation or token check before the store `set`, so that a stale start can't wipe a newer session.
5. **Chip:**
   - The label colour and the background must transition together.
   - Toggling must not shift the width, so the label weight stays the same in both states.
6. **Exercise detail:** the back button background is `ground`, per the artboard.
7. **Theme and tabs:**
   - Fix the misplaced `xpTrack` comment in `theme/index.ts`.
   - Remove the duplicated tab labels by keeping a single source.

## Outcome (2026-11-27)

Done in commits `5eb54cc` (A), `7452c65` (B), `f82957d` (D) and the access/home commit (C) on master. Migration `20261127180000_session_sets_unique.sql` is applied locally and was smoke-tested as `authenticated`: an upsert twice gives 1 row. tsc and the Android export pass. **Device QA is owed.**

Notes:
- Profile shows a spinner until its 4 queries settle.
- The podium marks "you" with a green border. The artboard shows no marker.
- sm Chip keeps 700/400 per the artboard, and an invisible bold copy reserves the width.
- FormScreen drops the bottom inset while the keyboard is open.

Left out: avatar upload still shows the raw `e.message`.
