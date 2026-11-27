# Gymward Follow-ups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Load the `animate-expo` skill before any motion code.

**Goal:** Ship the user-approved follow-ups from the design doc: four design elements that were left out, and five behaviour gaps.

**Architecture:** These are small, local changes in the existing screens, stores and services, plus one SQL function. Nothing is restyled beyond what each item needs.

**Tech Stack:** Expo 54, RN 0.81, Reanimated 4.1.7, TanStack Query, Supabase (local Postgres).

**Spec:** `docs/superpowers/specs/2026-11-27-gymward-followups-design.md`. The redesign spec `2026-11-26-gymward-redesign-design.md` and its phase plans still set the visual and motion rules.

## Global Constraints

- **Verification:**
  - `cd app && npx tsc --noEmit` exits 0, and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds.
  - SQL is smoke-tested through `docker exec -i supabase_db_maxxrep psql -U postgres -d postgres`.
- **Migrations:**
  - Apply new migrations only with `cd supabase && supabase migration up --local`.
  - **Never run `supabase db reset`**, because it wipes `auth.users`.
- **Theme and motion:**
  - Colours come only from theme tokens.
  - CSS transitions use only the typed constants in `theme/motion.ts`. Never use `"cubic-bezier(...)"` strings.
  - Honour reduced motion.
  - No per-frame `setState`. The count-up's ~30 ms steps are allowed by the spec.
- **Code and commits:**
  - Copy is pt-BR, and bold text goes through the app `Text`.
  - Commit on master as Luan, with no signatures. Check `git log --oneline -1` after each commit.

## Review Focus

1. **Undoing a set:**
   - Undoing the only completed set, a PR set, or a cardio set leaves consistent state.
   - The deleted row really is gone from the DB.
   - Rapid ✓ / undo taps can't create duplicate rows or leave orphan rows. Reuse the pending guard.
2. **Decimal weights:**
   - "62,5", "62.", "", "abc" and "0" are handled: an empty field still means "accept the target", as today.
   - The ghost target placeholder still shows.
3. **Optimistic reorder:** if the mutation fails, the list rolls back and the colours (`workoutVisual` by index) follow the order shown.
4. **Error states:** offline on Social, UserProfile or Exercise shows the retry block, and retry works when the network comes back.
5. **Rank:** `get_user_rank` matches the position `get_leaderboard` shows for the same user, including ties broken by username or user_id.

---

### Task 1: Sessão — desfazer série, falha ao salvar, peso decimal

**Files:** `app/src/stores/activeWorkoutStore.ts`, `app/src/services/workoutService.ts` (add `deleteSet(setId)`), `app/src/app/workout/session.tsx`, `app/src/components/SetRow.tsx`, `app/src/components/CardioRow.tsx`, `app/src/components/session/SetCheck.tsx`, `app/src/app/workout/create.tsx` (weight input only), and a new `app/src/utils/weightInput.ts`

**Interfaces:**
- Produces:
  - `parseWeightInput(text: string): number | null`. It accepts a comma or a dot. It returns null for an empty value, a lone separator, or a non-numeric value.
  - `formatWeight(n: number | null): string`. It shows decimals only when the value has them.
  - Store actions:
    - `uncompleteSet(exerciseId, setNumber): Promise<void>`. It deletes the row by its id, marks the set incomplete, keeps the values the user typed, and recomputes the session PR best.
    - `completeSet` rolls back to incomplete and rethrows on failure.
- [ ] **Step 1:** Add `weightInput.ts`.
  - SetRow and the editor weight field keep a local text state, and parse on blur or submit.
  - Before a ✓ completes the set, commit the parsed value.
  - Typed text that fails to parse leaves the stored value unchanged.
- [ ] **Step 2:** Undo flow.
  - Tapping the ✓ of a completed set calls `uncompleteSet` through the same per-set pending guard as `handleCompleteSet`.
  - No haptic on undo, or `select()`.
  - The `SetCheck` pop plays only on false → true.
- [ ] **Step 3:** Save failure.
  - `handleCompleteSet` catches the error and shows the existing Toast with the title "Não foi possível salvar a série" and the message "Verifique sua conexão e tente de novo."
  - No rest starts and no PR is recorded.
- [ ] **Step 4:** Run tsc and the export.
  - SQL check: insert a test row into a session owned by a test user, then delete it the way the service does. Or reason through the RLS policy `session_sets_all_via_parent`, cite it in the report, and skip the SQL if no test user exists.
- [ ] **Step 5:** Commit: `feat(session): undo set, save-failure rollback, decimal weights`.

### Task 2: Treinos — animação do editor, reordenação otimista, detalhe sem dado

**Files:** `app/src/app/workout/create.tsx`, `app/src/hooks/useWorkouts.ts` (the reorder mutation), `app/src/app/exercise/[id].tsx`, and a new `app/src/components/ui/ErrorState.tsx`

**Interfaces:**
- Produces: `<ErrorState title message? onRetry? />`. It shows an icon, a title, an optional message, and a "Tentar de novo" ghost `Button` when `onRetry` is given. Tasks 3 and 4 reuse it.
- [ ] **Step 1:** Editor body height animation.
  - The body is wrapped in a container that measures its content with `onLayout` on an inner absolutely-free view.
  - A shared value `h` animates from 0 to the measured height, and back on collapse, over 240 ms with `EASE_OUT`. The container has `overflow: hidden`.
  - Keep the `LayoutAnimationConfig skipEntering` behaviour for the initial open state: no animation on mount.
  - Reduced motion: instant.
  - No `layout=` transitions in cells.
- [ ] **Step 2:** Optimistic reorder.
  - `onMutate`: cancel the `workouts` queries, snapshot them, and `setQueryData` to the new order.
  - `onError`: restore the snapshot.
  - `onSettled`: invalidate.
- [ ] **Step 3:** Exercise detail.
  - Query error: show `ErrorState` with the title "Não foi possível carregar o exercício" and retry.
  - Finished loading with no exercise: show `ErrorState` with the title "Exercício não encontrado" and no retry.
  - The back button stays.
- [ ] **Step 4:** Run tsc and the export. Commit: `feat(workouts): editor height animation, optimistic reorder, exercise error states`.

### Task 3: Social — posição no ranking, estados de amizade, erros

**Files:** a new `supabase/migrations/<timestamp>_get_user_rank.sql`, `app/src/services/socialService.ts`, `app/src/hooks/useSocial.ts`, `app/src/app/user/[id].tsx`, `app/src/app/(tabs)/social.tsx`, `app/src/app/friends/search.tsx`, `app/src/app/friends/requests.tsx`, `app/src/app/add-friend.tsx` (error Alert only)

**Interfaces:**
- Produces:
  - SQL `public.get_user_rank(p_user uuid) returns int`. It is `security invoker`, uses the same ranking CTE ordering as `get_leaderboard`'s global scope, returns null when the user has no stats row, and is granted to `authenticated`.
  - `fetchUserRank(userId)` and `useUserRank(userId)`.
  - A relationship helper shared by Search and UserProfile. Extract it if it is inline in `search.tsx` today: `relationshipOf(userId, friends, requests) → "none" | "incoming" | "outgoing" | "friends" | "self"`.
- [ ] **Step 1:** Write and apply the migration with `supabase migration up --local`.
  - SQL smoke test: for 2–3 users, compare `get_user_rank` with the rank `get_leaderboard('global', …)` returns for each.
- [ ] **Step 2:** UserProfile.
  - The subtitle reads "@user · #n no ranking" when the rank is non-null.
  - The action button maps the relationship state:
    - none → Adicionar (send)
    - incoming → Aceitar (accept in place)
    - outgoing → Pendente (disabled pill)
    - friends → Amigos (pill)
    - self → hidden
  - The local `isSuccess` hack goes away; state comes from the queries.
  - Query error: `ErrorState` with retry. The back button stays.
- [ ] **Step 3:** Social: when the leaderboard query errors, show `ErrorState` with retry instead of the empty text.
- [ ] **Step 4:** Friend mutation failures in Search, Requests, UserProfile and AddFriend show `Alert.alert("Ops", <error message or "Não foi possível concluir. Tente de novo.">)`. Wrap the `mutateAsync` calls in try/catch, or use `onError`.
- [ ] **Step 5:** Run tsc and the export. Commit: `feat(social): friend rank, full friend states, error handling`.

### Task 4: Resumo — contagem do XP

**Files:** `app/src/components/WorkoutSummary.tsx`

- [ ] **Step 1:** The XP total counts from 0 to the final value in 20 steps over 600 ms, with a `setInterval` of 30 ms. Ease the step values with an ease-out curve (`1 - (1-t)^3`), and end exactly on the final value.
  - It starts after the hero's entrance, with a ~300 ms delay.
  - Clean up the interval on unmount.
  - Reduced motion: show the final value immediately.
  - Keep `popIn` on the block, and use `Text tabular`.
- [ ] **Step 2:** Run tsc and the export. Commit: `feat(summary): XP count-up`.

---

## Outcome (2026-11-27)

Executed via subagent-driven development, commits `e7b76ac`→`597c390` on master, plus migration `20261127120000_get_user_rank.sql` applied locally. tsc + Android export pass; **device QA owed**.

**Open (not done):**
- `session_sets` has no unique key on `(session_id, exercise_id, set_number)`. A save that times out after the server already wrote it, followed by a re-tap, can duplicate the row and inflate XP at finish. The fix needs a migration (unique index) plus an upsert in `recordSet`.
- To check on a device:
  - the reorder may flash the old order for a frame on drop;
  - dragging a card while it is still expanding uses stale measurements;
  - the smoothness of the editor height animation.
- `add-friend.tsx` still shows the raw `e.message` inline; it should use `mutationErrorMessage`.
