# Gymward follow-ups: design (items 2 + 3)

**Date:** 2026-11-27. Approved by the user in conversation.
**Context:** these items finish the Gymward redesign (spec `2026-11-26-gymward-redesign-design.md`). They are the design elements that were left out and the behaviour gaps the phase reviews found.

## Decisions (user-approved)

**Design elements left out:**
1. **Desfazer série:**
   - Tapping the ✓ of a completed set un-completes it.
   - The set's `session_sets` row is deleted (the existing RLS `session_sets_all_via_parent` allows it), and the row becomes editable again with its previous values.
   - The in-session PR best is recomputed from the remaining completed sets.
   - XP is unaffected, because it is computed at finish.
2. **"#n no ranking" on the friend profile:**
   - A new SQL function `get_user_rank(p_user uuid) returns int`, using the same ordering as `get_leaderboard`'s global scope: `total_xp desc, username nulls last, user_id`.
   - It returns null when the user is unranked.
   - The UserProfile subtitle becomes "@user · #n no ranking".
3. **Editor expand/collapse height animation:**
   - Animate the real, measured height of the card body (Reanimated shared value, 240 ms `EASE_OUT`, `overflow: hidden`), so the FlatList cells below move with it.
   - Layout cost for ~240 ms on a short list is accepted.
   - Reduced motion: instant.
   - Needs a device check.
4. **XP count-up on Summary:** about 20 discrete steps over 600 ms (setState at ~30 ms intervals, never per frame), ending exactly on the final value. Under reduced motion it shows the final value immediately.

**Behaviour gaps:**

5. **Decimal weights:**
   - Weight inputs in SetRow, CardioRow (if it has a weight) and the editor keep the raw text while typing.
   - Both comma and dot are accepted ("62,5" and "62.5").
   - The value is parsed to a number on blur or submit.
6. **UserProfile friend states:**
   - The screen shows Adicionar / Pendente / Aceitar (accepts in place) / Amigos.
   - These come from the same relationship data and logic Search uses.
7. **Silent failures:**
   - A failed `recordSet` rolls the set back to incomplete and shows a toast "Não foi possível salvar a série".
   - A failed friend-request mutation (send, accept, cancel, decline) shows an Alert with the error.
8. **Error states:**
   - Social, UserProfile and Exercise detail show an error block with "Tentar de novo" (refetch) when their query errors.
   - Exercise detail shows "Exercício não encontrado" when the data is missing, instead of spinning forever.
9. **Optimistic reorder:**
   - Meu Treino updates the `workouts` query cache in `onMutate`.
   - On error it rolls back to the snapshot and invalidates.

## Constraints

- All the redesign constraints still apply: theme tokens only, typed motion constants, reduced motion honoured, pt-BR copy, master, commits as Luan.
- Verification:
  - `tsc` plus the Android export, plus SQL smoke tests through `docker exec -i supabase_db_maxxrep psql -U postgres -d postgres`.
  - Apply the new migration with `supabase migration up --local`. **Never** run `supabase db reset`.
