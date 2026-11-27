# Gymward Phase 4: Social and Profile Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Load the `animate-expo` skill before any motion code.

**Goal:** Re-skin Social/Ranking, Buscar amigos, Pedidos, Adicionar amigo, Perfil, and Perfil de amigo to their artboards. Also close two Phase 3 session-safety carry-overs. This finishes the Gymward redesign.

**Architecture:** Screens keep their hooks (`useLeaderboard`, `useFriendRequests`, `useFriends`, `useMyUsername`, `usePublicProfile`, `useUserStats`, `useAssessment`, `useUploadAvatar`, and the achievement hooks) and their navigation. Only the presentation changes, built on the shared primitives. Profile and UserProfile share new components under `app/src/components/profile/`.

**Tech Stack:** Expo 54, RN 0.81, Reanimated 4.1.7, Expo Router, and the Phase 1–3 primitives.

**Spec:** `docs/superpowers/specs/2026-11-26-gymward-redesign-design.md`. Its "Achievements" decision is binding: Profile shows a row of 4 plus "Ver todas", which opens the full grid. Tap-for-detail stays. Tiles are tier-tinted, and the icon is the emoji. Artboards: `docs/design/gymward/{Social,Search,Requests,AddFriend,Profile,UserProfile}.dc.html`. **Where this plan's text and an artboard differ, the artboard wins.**

## Global Constraints

The Phase 3 constraints still apply (`docs/superpowers/plans/2026-11-26-gymward-phase3-workout.md`):
- **Verification:** `cd app && npx tsc --noEmit` exits 0, and `npx expo export --platform android --output-dir /tmp/gw-export` succeeds.
- **Colours:** only from tokens.
- **Motion:**
  - Use only typed CSS transition constants, never `"cubic-bezier(...)"` strings.
  - Animate only transform and opacity, and honour reduced motion.
  - Motion runs on the UI thread.
  - No entrance animations on tab roots (Social, Perfil). Occasional screens may use `riseIn(i)` on at most 6 blocks.
- **Behaviour is identical:**
  - Same queries, mutations, and navigation.
  - The username gate on Social stays.
  - The invite share stays, with the `gymward://add-friend?u=` link.
  - Logout, avatar upload, streak-reminder toggle, and the assessment link stay. The dev-ui long-press on the Profile title stays.
- **No invented data:** omit artboard elements that have no backing data. Sample names and numbers are replaced by real data.
- **Commits:**
  - Commit on master as Luan, with no signatures.
  - After committing, check `git log --oneline -1` to confirm the commit landed.

## Review Focus

1. **Ranking edge cases:**
   - Fewer than 3 entries: the podium renders the slots it has, with no empty crashes.
   - The current user is in the top 3, or is not ranked at all: the "Sua posição" bar is hidden or shows correctly.
   - The Amigos scope with 0 friends shows today's empty state.
   - Long names truncate.

   → Task 2.
2. **Friend-request button states** (Adicionar / Aceitar / Pendente / Amigos / sem username) on Search and UserProfile: each maps to today's logic, and buttons disable while a mutation is in flight. → Tasks 3 and 4.
3. **Profile with partial data:** no assessment (shows today's reminder or link), no stats yet, 0 achievements, no avatar (initials), and a failed avatar upload (shows today's error). → Task 4.
4. **Session safety:** a late `startSession` from an abandoned session must not overwrite a newer one. Back gestures during a session ask for confirmation, as the X button does. → Task 1.
5. **Large lists:** the ranking and the full achievements grid use virtualized lists or bounded maps, with stable keys. → Tasks 2 and 4.

---

### Task 1: Session-safety carry-overs (from Phase 3)

**Files:**
- Modify: `app/src/app/workout/session.tsx`, `app/src/stores/activeWorkoutStore.ts`

**Interfaces:**
- Produces: `startSession(workoutId, name, exercises, isCancelled?: () => boolean)`. It checks `isCancelled?.()` after its network await and before the store `set`, and returns without writing when the call was cancelled. The session screen passes `() => cancelled` from its mount effect.
- [ ] **Step 1:** Implement the cancellation guard. If a session row was created for a cancelled call, leave it, as today. Do not add new RPCs.
- [ ] **Step 2:** Intercept back gestures during an active, unfinished session. Use the Expo Router/React Navigation `beforeRemove` listener (`navigation.addListener("beforeRemove", e => …)`):
  - Call `e.preventDefault()` and show the same "Sair do treino?" Alert.
  - On "Sair", call `navigation.dispatch(e.data.action)`.
  - Skip the prompt when the session is finished (the Summary is showing), or when the exit came from the confirmed X button. Use a ref flag for that.
- [ ] **Step 3:** Run tsc and the export. Commit: `fix(session): cancel stale startSession, confirm back gesture`.

### Task 2: Social / Ranking

**Files:**
- Modify: `app/src/app/(tabs)/social.tsx`, `app/src/components/LeaderboardRow.tsx`
- Create: `app/src/components/social/Podium.tsx`, `app/src/components/social/MyRankBar.tsx`

**Interfaces:**
- Consumes: `SegmentedControl` (Global / Amigos), `Avatar`, `PressableScale` (`card`), `Icon` (`user-plus`, `users`, `crown`), `Text` (`tabular`), `useTabBarSpace()`.
- Produces:
  - `<Podium entries={top3} onPress(userId) />`. It draws #2 / #1 / #3 as in `Social.dc.html`: #1 in the centre and raised, with the `crown`. Each slot shows the avatar, name, and "#n · Lv x". It renders 1–3 entries without empty slots crashing.
  - `<MyRankBar rank level xp />`. This is the sticky "Sua posição: #12 · Lv 6 · 1860 XP" bar above the tab bar. It is hidden when the user is in the visible top or not ranked.
  - `LeaderboardRow` restyled: rank number, avatar, "Name" with "@username" below it (`numberOfLines={1}`), and "Lv n" with "XP" on the right.
- [ ] **Step 1:** Rebuild `social.tsx` to match `Social.dc.html`:
  - Header with the "Ranking" title, plus the search and requests icon buttons. The requests badge count stays.
  - The `SegmentedControl` scope switch.
  - Podium for the top 3, then a `FlatList` for the rest.
  - `MyRankBar`.
  - Keep the username gate screen (restyled with `Button`) and the empty states.
  - Row press goes to `/user/[id]` as today.
- [ ] **Step 2:** Run tsc and the export. Commit: `feat(social): Gymward ranking`.

### Task 3: Buscar amigos, Pedidos, Adicionar amigo

**Files:**
- Modify: `app/src/app/friends/search.tsx`, `app/src/app/friends/requests.tsx`, `app/src/app/add-friend.tsx`
- Create: `app/src/components/social/PersonRow.tsx`

**Interfaces:**
- Produces: `<PersonRow avatarUrl name subtitle action? onPress? />`. It has a 48 px avatar, a name, and a subtitle ("@user · Lv n" or "sem username"). `action` is a small pill `Button`, or a status pill, as drawn: "Adicionar" green, "Aceitar" green, "Pendente" muted, "Amigos" muted outline, "Recusar"/"Cancelar" ghost.
- [ ] **Step 1:** Rebuild `search.tsx` to match `Search.dc.html`:
  - Back button and title.
  - Search `TextField` with `leftIcon="search"`.
  - The "Compartilhar link de convite" card with its share action. Keep the message text and link.
  - Results as `PersonRow`s, with each state mapped from today's logic.
- [ ] **Step 2:** Rebuild `requests.tsx` to match `Requests.dc.html`: the "RECEBIDOS (n)" section with Aceitar and Recusar, and the "ENVIADOS (n)" section with Cancelar. Keep the mutations and empty states.
- [ ] **Step 3:** Rebuild `add-friend.tsx` to match `AddFriend.dc.html`:
  - The `add-friend.jpg` illustration, the message line, the explainer, and the "Ir pro Social" button.
  - Keep every result state the screen handles today: success, already friends, error, and self.
- [ ] **Step 4:** Apply `riseIn` on the occasional screens (Search, Requests, AddFriend), on at most 6 blocks each.
- [ ] **Step 5:** Run tsc and the export. Commit: `feat(friends): Gymward search, requests, invite`.

### Task 4: Perfil + Perfil de amigo

**Files:**
- Modify: `app/src/app/(tabs)/profile.tsx`, `app/src/app/user/[id].tsx`, `app/src/components/AchievementGrid.tsx`, `app/src/components/StatBlocks.tsx` (restyle or replace), `app/src/components/AssessmentReminderCard.tsx` (only if Profile needs a variant)
- Create: `app/src/components/profile/ProfileHeader.tsx`, `LevelCard.tsx`, `StreakCard.tsx`, `AchievementsRow.tsx`, `AssessmentCard.tsx`, and `app/src/app/achievements.tsx` (the full grid route), or a modal, if the artboard implies one

**Interfaces:**
- Produces:
  - `<ProfileHeader avatarUrl name subtitle onAvatarPress? action? />`. Shows the avatar with a camera badge when editable, the name, and the email or "@user · #n no ranking".
  - `<LevelCard level totalXp xpInLevel xpToNext />`. It is yellow and has a `ProgressBar`, the "a / b XP — faltam c pro level n+1" line, and "<total> XP totais".
  - `<StreakCard weeks best />`. It shows "<n> sem de streak" and "Recorde: <best> semanas".
  - Stats grid: workouts, total kg, exercises, PRs. Restyle `StatBlocks` to the artboard tiles; it is used by profile and `user/[id]`.
  - `<AssessmentCard />`. Shows IMC with its classification and kcal/dia, with "Editar" going to `/assessment`. When there is no assessment, it shows the existing reminder.
  - `<AchievementsRow unlocked total items onSeeAll onPressItem />`. It has the "CONQUISTAS u / t" header and 4 tier-tinted tiles (emoji icon, padlock `lock` icon when locked). "Ver todas" goes to the full grid.
- [ ] **Step 1:** Rebuild `profile.tsx` to match `Profile.dc.html`:
  - ProfileHeader, LevelCard, StreakCard, the stats grid, AssessmentCard, and AchievementsRow.
  - Keep: the reminder toggle row (restyled), logout ("Sair", as a ghost `Button` at the bottom), avatar upload, and the dev-ui long-press.
  - No entrances, because this is a tab root. Only the LevelCard `ProgressBar` fill runs on mount.
- [ ] **Step 2:** Rebuild `user/[id].tsx` to match `UserProfile.dc.html` with the same components:
  - Read-only, with a back button.
  - The friend action button maps to today's states.
  - Hide the AssessmentCard; it is private.
  - `riseIn` is allowed here.
- [ ] **Step 3:** Restyle `AchievementGrid` (the full grid) to the tile style, keeping the tap-for-detail modal. Use it on the "Ver todas" route or modal.
- [ ] **Step 4:** Delete any component left with no callers, after grepping (for example the old `AssessmentReminderCard` variant, if it was replaced).
- [ ] **Step 5:** Run tsc and the export. Commit: `feat(profile): Gymward profile + friend profile`.

---

## Outcome (2026-11-26): redesign complete

Executed via subagent-driven development, commits `abe67ec`→`9d0f8dd` on master. tsc + Android export pass; **device QA owed by the user**, especially the iOS swipe-back confirmation in a session (`usePreventRemove`) and Android hardware back.

Decided during execution:
- Session exit uses `usePreventRemove`. The session is the first route of a nested stack, so `gestureEnabled:false` would have no effect.
- Received requests are sorted newest-first, and the first card is highlighted as the most recent.
- `@react-navigation/native` 7.2.2 and `@react-navigation/bottom-tabs` 7.15.11 are now direct dependencies, pinned to the copies expo-router already uses.
- `@expo/vector-icons` is removed. Every icon now comes from `ui/Icon`.
- The friend profile subtitle omits "#n no ranking" because public profiles have no rank field.

**Follow-ups** (not blocking):
- UserProfile only shows Adicionar / "Pedido enviado". It has no Pendente or Aceitar state.
- Friend-request failures give no feedback.
- When Social or UserProfile fail to fetch, they show "Nenhum usuário ainda." or spin forever.
- Profile pops in while stats load, and the achievements count shows "0/n" during loading.
- With the default retries (3), social mutations stay pending for about 7 s when refetches fail.
- The podium doesn't mark the current user.
- Some `theme.colors.background` leftovers remain in layouts and in username.tsx. Their headers are hidden, so nothing shows.
- Carry-overs from Phases 1–3 are listed at the end of each phase plan, for example decimal weights and non-optimistic reordering.
