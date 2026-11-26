# Gymward redesign: design doc

**Date:** 2026-11-26
**Source of truth:** canvas "Gymward — Redesign do app" (https://claude.ai/artifact/814N9kkhad2Z7Tac6u1K7r). Its artboards are copied into the repo at `docs/design/gymward/*.dc.html` so builders can read them offline. Each `.dc.html` is HTML with inline styles; read the markup as the visual spec and the `<helmet><style>` block as the motion spec.

## Intent

The app is being rebranded from **MaxxRep** to **Gymward**, and every screen is getting a new visual design. The user wants the app to match the artifact in name, icon, palette, type, layout, imagery, and motion. The motion should follow Emil Kowalski's design-engineering approach (skills `emil-design-eng` and `animate-expo`): quick, purposeful, interruptible, and never decorative on high-frequency actions.

## Goals

- Rename the app to Gymward: display name, slug, URL scheme, icon, adaptive icon, splash, and the in-app strings that say "MaxxRep".
- Replace the theme. The amber `#ffc400`, Bebas Neue and Barlow Condensed theme becomes the Gymward system: Oxanium for headings and numbers, Barlow for text, a dark ground, and five accent colours.
- Re-skin all 18 app screens to match their artboards (Landing excluded, see Non-goals).
- Ship one shared "feel" layer (press, haptics, entrances, progress) so every screen moves the same way.
- Deliver in four phases. The app compiles and runs after each phase, so the user can test on a device between them.

## Non-goals

- The Landing page artboard and the untracked `landing/` folder. These come later as a separate project.
- New features or data changes. Every screen keeps its current behaviour, data, hooks, and navigation. Only its presentation changes.
- Renaming local infrastructure. `supabase/config.toml` `project_id = "maxxrep"` (Docker container names) and the repo folder stay as they are.
- Generating new images. The `Prompts` artboard (IMG-xx prompts) is reference only.

## Anti-goals: failure even if it "works"

- Motion on the JS thread (a `setState` per frame, core `Animated`, animated `height`/`width` on in-flow views).
- Animating high-frequency actions. Tab switches slide nothing. Typing and scrolling get no flourish.
- Screens that each re-declare colours and press styles instead of using the shared layer.
- Losing existing behaviour during the re-skin (for example drag-to-reorder, ghost target weight, cardio rows, the rest timer, PR toasts, or the friend-request flow).
- Ignoring reduced motion.

## Constraints

- Expo SDK 54, RN 0.81, new architecture, Reanimated **4.1** (with `react-native-worklets` and the babel plugin already set up), Gesture Handler, draggable-flatlist, Expo Router with typed routes.
- No unit-test framework. Verification is `cd app && npx tsc --noEmit` (exit 0), plus an Android bundle export, plus device QA by the user.
- Work lands directly on `master`, one commit per task, as in previous plans.
- Install dependencies with `npx expo install`.

## Approaches considered

1. **Foundation first, then screens by flow** *(chosen)*. Phase 1 builds the theme, assets, rename, and shared components. Phases 2–4 re-skin the screens flow by flow. Pro: one source of truth for motion, and each phase can be tested. Con: until Phase 4, old layouts coexist with new ones. Because the theme swaps in Phase 1, old layouts already use the new colours.
2. **One big plan for all 19 screens.** Fewer handoffs, but nothing can be tested until the end, and the result is hard to review.
3. **Screen by screen, without shared components.** Fast at first, but motion becomes inconsistent and maintenance gets expensive. Rejected.

The user picked approach 1, with the Landing page out of scope.

## Decisions

### Decided by the user
- The name, icon, and scheme all change to Gymward. "Everything changes according to the artifact."
- Approach 1 (four phases). No landing page.
- **Rest vs Finish:** keep Rest full-screen as drawn. Do not start a rest after the last set of the workout. On the last exercise, Session's "Próximo →" button becomes "Finalizar" in the same style (green). This fixes the old overlap where RestTimer covered FINALIZAR.
- **Achievements:** Profile and UserProfile show the drawn row of 4 tiles plus a "Ver todas" link that opens the full grid. Tap-for-detail stays. Tiles take the new style, tinted by tier as drawn, but the icon stays the emoji from `achievements.icon` (locked tiles use the padlock SVG). Custom SVG achievement icons can come later.

### Builder's calls (made by Claude, open to correction)
- **Scheme** becomes `gymward`, and the slug becomes `gymward`. The share link in `friends/search.tsx` becomes `gymward://add-friend?u=…`. Old `maxxrep://` links stop working. This is acceptable because the app is pre-release.
- **Icons:** add `react-native-svg` and port the artifact's inline stroke icons into one `Icon` component (`name` → path) so the icons match exactly. Remove `@expo/vector-icons` usages as screens are re-skinned.
- **Haptics:** add `expo-haptics`. The light impact fires on primary CTAs and set completion. Selection haptics fire on chip, segment, and checkbox toggles. A success notification fires on finishing a workout and on a PR. Taps on plain links get no haptics.
- **Fonts:** add `@expo-google-fonts/oxanium` (500/600/700/800) and `@expo-google-fonts/barlow` (400/500/600/700). Remove Bebas Neue and Barlow Condensed once nothing references them.
- **Images:** download the canvas blobs used by app screens into `app/assets/images/` with descriptive names (logo wordmark, W icon, Home XP-card hero `ea4ab73…`, the three workout-card illustrations, and the login, register, username, add-friend, and summary illustrations). Generate the app icon and adaptive icon from the W icon on `#0E0F0E`. The splash uses the **wordmark** on `#0E0F0E`, as the brand artboard says ("o wordmark entra no login e no splash").
- **Workout card colour and illustration** have no data source. Assign them by list position in the cycle blue `#7D84F5` → coral `#F57F7D` → sage `#87A08F` (with the matching illustration and dark ink colour). This is a pure helper (`workoutVisual(index)`), with no schema change.
- **Avatar:** the artboards show a stock photo. The app keeps showing the real user avatar through the existing `Avatar` component, restyled.
- **Logout:** Profile keeps its "Sair" button even though the artboard omits it, because behaviour is unchanged.
- **Blob `380d08…`** is the stock avatar placeholder. It is not shipped, because real avatars are used.
- **Tab bar:** a custom floating pill (`#242725`, 56 px circular buttons, active = green), as drawn. This replaces the default Tabs bar through `tabBar={…}`. Tab switches are not animated. Only the button's press feedback animates.

## Design system (Phase 1)

### Tokens (`app/src/theme/index.ts`, rewritten; keep the `theme` export shape so old screens still compile)
- Ground `#0E0F0E` · surface `#1A1C1B` · elevated `#242725` · border `#2E3230` / `#3A403C` · text `#F4F6F4` · text secondary `#A7B0AA` · muted / placeholder `#7C857F` · chip text `#C9D0CB`.
- Accents: green `#7DF4A3` (action, active, success) · yellow `#F5DC7D` (highlight, XP, progress) · coral `#F57F7D` (streak, kcal, alert) · blue `#7D84F5` (workouts, social) · sage `#87A08F` (secondary, cardio). Every accent carries a dark ink colour for text on top of it (taken from the artboards, for example `#22264A` on blue, `#4A1F1E` on coral, `#1F2E24` on sage, `#4A4630` on yellow).
- Radii as drawn: pills `999`, cards 24–30, inner tiles 16–22, checkboxes 9.
- Type: Oxanium for headings, numbers, timer, levels, and CTAs. Barlow for body text, labels, and inputs. Numbers use tabular figures (`fontVariant: ['tabular-nums']`).
- Map legacy keys (`primary`, `secondary`, `streak`, `xpBar`…) to the new values so screens not yet re-skinned look coherent.

### Motion tokens (`app/src/theme/motion.ts`)
- `EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)`, `EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1)`, `EASE_SHEET = Easing.bezier(0.32, 0.72, 0, 1)`.
- Durations: press 160 ms · small state change (chips, checkbox, segment thumb) 150–240 ms · entrances 420–520 ms · XP fill 900 ms with a 200 ms delay.
- A `useReducedMotion()` check is part of every primitive. Under reduced motion, scale and translate become an opacity fade, or nothing.

### Shared components (`app/src/components/ui/`)
| Component | Spec (from the `gw-feel` CSS) |
|---|---|
| `PressableScale` | Scale to 0.97 on press-in (0.985 for `card` variant), 160 ms EASE_OUT, transform only, optional haptic. Base for every tappable. |
| `Button` | Pill, height 52–58. Variants: `primary` (green on ink), `ghost` (1 px `#3A403C` border), `dark` (ink bg, accent text, as on cards), `disabled` (`#242725` / `#7C857F`). |
| `Chip` | Height 34–36 pill. Variants: selected (light bg, ink text), outline, accent-outline (blue). Bg and border colour cross-fade over 160–200 ms. |
| `Checkbox` | 26 px, radius 9. The check mark goes from opacity 0 to 1 over 150 ms and from scale 0.6 to 1 over 240 ms with EASE_OUT. |
| `SegmentedControl` | Thumb translates over 240 ms with EASE_OUT. Label colour changes over 200 ms. Used in Assessment and Social. |
| `ProgressBar` | Track plus fill. On mount, the fill reveals left to right (900 ms with EASE_OUT and a 200 ms delay, scaleX or a width change on an absolute child). |
| `TextField` | Surface pill or rounded field. On focus, the border turns green and a soft 4 px green ring appears over 200 ms. |
| `FloatingTabBar` | As decided above. |
| `AccentCard` | Coloured rounded card with an optional illustration slot. |
| `Icon` | The ported SVG icon set. |
| `FadeInUp` / entering presets | Opacity 0 and translateY 10 rising to rest over 420 ms (EASE_OUT). The "pop" variant uses scale 0.94 over 520 ms. Staggered by index, 40–60 ms apart, capped. Uses Reanimated `entering`. |

## Screens (Phases 2–4)

Each screen is rebuilt to its artboard using the shared components, with its current data and handlers kept intact.

**Phase 2: Access and Home.** Login, Register, Username (`friends/username.tsx`), Home, Assessment. Motion: the Home XP bar fills on mount, and the Assessment segmented control. The pill tab bar lands with Home.

**Phase 3: Workout.** Workouts (keeps drag-to-reorder; the lifted card scales to 1.02 with a deeper shadow while dragging, using a spring for the snap back), AddExercises (checkbox rows, selected border fades to green, sticky gradient footer with count and a CTA that switches between enabled and disabled), Editor (steppers with press feedback), Exercise detail (keeps `AnimatedExerciseImage`), Session (set row background and border fade on completion, check pop, success haptic), Rest (full-screen state inside Session, as drawn; PR toast slides in from the top over 400 ms, a ring countdown runs linearly through `stroke-dashoffset` on the UI thread via Reanimated + SVG, and the timer no longer covers FINALIZAR: fix the known overlap), Summary (the XP count-up, if kept, runs on the UI thread and is never a per-frame `setState`; staggered rise of stat blocks, then pop on the highlight items, with a success haptic).

**Phase 4: Social and Profile.** Social/ranking (segmented control, podium and list cards), Search, Requests, AddFriend, Profile, UserProfile (friend profile).

## Verification per phase

- `npx tsc --noEmit` exits 0.
- An Android bundle export succeeds.
- A grep finds no remaining "MaxxRep" or `maxxrep://` in `app/src` (Phase 1).
- The user does device QA after each phase. The UI runtime check (no JS-thread animation) happens by review, because the project has no test harness.

## Left to the builder

- Exact component APIs and file split inside `components/ui/`.
- How to read each artboard's values into style objects. Match spacing, sizes, and colours as drawn. Pixel-perfect fidelity is not required where an RN platform convention conflicts.
- Stagger caps and per-screen entrance choices beyond the ones listed, as long as they pass the frequency gate: entrances only on screens visited occasionally, never on tab roots revisited constantly. Home's XP fill runs once per mount.
