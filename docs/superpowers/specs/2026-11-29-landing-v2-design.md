# Gymward landing v2 — design

## Intent

Rebuild the Gymward landing page so it **shows what the app does** — every main feature with a live demo of its real screen — and **ends in a waitlist form** for the launch. The app isn't in the stores yet, so the page's one job is to turn a visitor into a waitlist email.

Motion follows Emil Kowalski's design-engineering approach (the `emil-design-eng` skill): purposeful, fast, interruptible, transform/opacity only, strong ease-out, springs for anything pointer-driven, and nothing animates without a reason. React Bits components may be used for section effects where they add something.

Audience: Brazilian gym-goers (pt-BR copy), mostly arriving on a phone from a shared link.

## Goals

- Present the app's features, each paired with a recreated, animated screen of the app inside a phone frame.
- A waitlist form at the end (plus a CTA in the header and hero that scrolls to it) that writes to the existing `public.waitlist` table in Supabase Cloud.
- Feel like the app: same palette, fonts, and tone as the Gymward redesign.
- Fast on a mid-range Android over 4G: LCP < 2.5 s, page usable before the demos load.

## Non-goals

- No app-store links or download buttons (the app isn't published).
- No blog, pricing, or login.
- No anti-spam captcha for now (see Risks).
- No i18n: pt-BR only.

## Anti-goals (it fails even if it works)

- Generic "AI SaaS template" look: gradient blobs, glassmorphism cards, emoji icons, stock fitness photos as the main content.
- Demos that don't look like the actual app (wrong colours, made-up screens or features).
- Motion that slows reading: long entrances, scroll-jacking, text that waits for an animation before it can be read.
- Heavy page: shipping three.js/WebGL or a big animation library for a small effect.

## Constraints

- Lives in `landing/`, which is **now committed** (user's decision, 2026-11-29; this lifts the earlier "don't commit landing/" rule for the new version only). `landing/.env`, `node_modules/` and `dist/` stay out of git.
- The current static v1 in `landing/` is not in git. Before replacing it, move it to `landing-v1/` at the repo root (kept uncommitted, local backup).
- Brand: colours from `app/src/theme/index.ts` — ground `#0E0F0E`, text `#F4F6F4`, green `#7DF4A3`, blue `#7D84F5`, yellow `#F5DC7D`, coral `#F57F7D`, tier colours for medals. Fonts: Oxanium (display, 200–800) and Barlow (body) from Google Fonts. Logos and existing images in `landing/assets/` (logo-mark.svg, logo-wordmark.svg, hero-*.webp, treino-*.webp, friends.webp, og.jpg).
- Screens to recreate are the real ones. Sources of truth: the app code under `app/src/app/` and `app/src/components/`, and the HTML design mocks in `docs/design/gymward/*.dc.html` (Home, Workouts, Session, Rest, Summary, Exercise, Profile, Social, Achievements tiles in `achievement-tiles.png`, Assessment, Search).
- Achievement medal icons: reuse the PNGs in `app/assets/images/achievements/` and the medal geometry of `app/src/components/ui/AchievementBadge.tsx`.
- `prefers-reduced-motion`: every demo still shows its final state, with no looping motion.
- Accessible: demos are decorative (`aria-hidden`), each paired with a real text description; the form has labels, visible focus, and an announced result.

## Approaches considered

- **A. Vite + React + TypeScript (chosen by the user).** Each recreated screen is a React component; React Bits components drop in as-is; Motion (`motion` package) for springs and entrances. Adds a build step (`npm run build` → `dist/`). Demos are lazy-loaded when they near the viewport to keep the first load light.
- B. Keep static HTML/JS. No build, but every React Bits effect would be rewritten by hand and 7–8 animated screens get hard to maintain. Rejected.
- C. Astro with React islands. Lightest output, but one more tool for a single page; A with lazy demos gets most of the gain. Rejected.

## Page structure (proposal — the builder's starting point)

1. **Header** (sticky, blurred): wordmark, anchor links (Recursos, Social, Lista de espera), green pill CTA "Entrar na lista".
2. **Hero**: headline in the v1 voice ("Cada série vale XP." — true in aggregate: XP is computed from the sets you log, shown at the end of the workout), one-line subhead, CTA to the form, and a phone running the **Home** demo (XP card filling, "Próximo treino" card). Text renders immediately; the phone animates in after.
3. **Como funciona** — three steps: Monte seu treino → Marque cada série → Suba de nível.
4. **Feature showcase** — a scroll section where the phone stays pinned (sticky, not scroll-jacked) and the feature copy scrolls past it; the active feature swaps the screen. On narrow screens it becomes a stacked list, one phone per feature. Features, in order:
   - **Treinos A, B, C** — workout list, rotation shows what's next. *Workouts screen.*
   - **Sessão** — tick a set, the row turns green and the rest timer starts. (The app shows no XP per set; XP appears only in the summary — don't invent it.) *Session screen.*
   - **Descanso** — rest ring counts down by itself, shows the next exercise. *Rest screen.*
   - **Recordes** — PR toast appears mid-rest. *Rest/Session with toast.*
   - **Resumo + XP + calorias** — end-of-workout summary: XP total, level progress, and the calorie estimate from bodyweight, exercises and real time. *Summary screen (`WorkoutSummary.tsx`).*
   - **Conquistas** — medal tiles unlock one by one (bronze → gold). *Achievements grid.*
   - **Biblioteca** — 971 exercises in the catalog, 873 with photos (verified in the cloud DB on 2026-11-28); copy says "mais de 870 exercícios com foto e passo a passo". Search filters live. *Source: `app/src/app/workout/add-exercises.tsx` and `exercise/[id].tsx` (not `Search.dc.html`, which is friend search).*
5. **Social / Ranking** — the blue band from v1, with the **Social** demo: friends' podium ranked by total XP (all-time — there is no weekly ranking), and a friend request arriving as a push notification.
6. **Waitlist** — big closing headline ("Bora treinar?" from v1), email field + button, success state in place ("Pronto! Você está na lista."). A duplicate email shows the same success message.
7. **Footer** — logo, © Gymward, contact e-mail placeholder.

Copy is pt-BR, short, in the app's voice. Feature claims must match what the app really does today.

## Demos

- One phone-frame component (Android-style, rounded, status bar) that hosts a screen at a fixed logical size (390×844) scaled to fit.
- Each screen is a small React component built from shared primitives that mirror the app's (Card, Chip, Button, ProgressBar, SetRow, Medal). Static mock data in Portuguese (real exercise names from the catalog).
- Each demo runs a short **script** (a timeline of states: tick set 1, XP +12, start rest…) that plays when it enters the viewport, loops with a pause, and pauses when off-screen or the tab is hidden.
- Exercise photos: a handful copied from the cloud storage bucket into `landing/public/demo/` (no hotlinking). Image licensing risk noted in memory: use only a few, and prefer the illustrated ones if they exist by then.

## Motion

- Section and text entrances: short (≤ 400 ms), translate ≤ 12 px + opacity, ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, small stagger; trigger once.
- Demos: springs for UI that reacts (ticks, toasts, medal pop); linear only for timers.
- React Bits: pick by fit, e.g. a text reveal for section titles, a count-up for numbers (971 exercícios, XP), a subtle animated background for the hero. Skip anything WebGL/three.js. The builder picks the components and lists them in the PR description.
- Buttons: press scale 0.97, hover only on pointer devices.

## Waitlist backend

- New migration `supabase/migrations/<ts>_join_waitlist.sql`: `public.join_waitlist(p_email text, p_source text default 'landing') returns void`, `security definer`, `set search_path = public`. Trims and lowercases the email, validates the format (basic regex, ≤ 254 chars), caps `p_source` length, inserts with `on conflict (email) do nothing`. `grant execute` to `anon`; revoke from public. The table keeps no client policies.
- Applied locally (`supabase migration up --local`) and to the cloud (`supabase db push`). Never `supabase db reset`.
- The landing calls it with plain `fetch` (no supabase-js): `POST {VITE_SUPABASE_URL}/rest/v1/rpc/join_waitlist` with headers `apikey` + `Content-Type: application/json`, body `{ "p_email": … }`. Env in `landing/.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` — the cloud project URL and publishable key; both are public).
- Form states: idle → sending (button spinner, disabled) → success, or error with a friendly message ("Não deu certo agora. Tenta de novo?"). Client-side email check before sending.

## Build and deploy

- `landing/`: Vite + React 19 + TypeScript, `motion`, React Bits components copied into `src/components/bits/`. No CSS framework required; CSS modules or plain CSS with custom properties for the tokens (builder's call).
- `npm run dev`, `npm run build` → `dist/`. Deploy: Vercel Git integration on the repo, root directory `landing`, build `npm run build`, output `dist`; the two `VITE_*` values set in Vercel's env (and in local `landing/.env`, with a committed `landing/.env.example`). Update `landing/README.md` accordingly. Connecting Vercel is done by the user.
- Meta: title, description, OG image (reuse `og.jpg`), favicon, `lang="pt-BR"`, theme-color.

## Verification

- `npm run build` passes with no TS errors.
- Check in a browser at 390 px and 1440 px: no horizontal scroll, demos play, reduced-motion shows final states.
- Waitlist: submit a new email (row appears in cloud `waitlist`), the same email again (success, no duplicate), an invalid email (inline error, no request).
- Lighthouse mobile: performance ≥ 85.

## Risks

- **Spam on the waitlist**: the RPC is open to anyone with the public key. Acceptable for now; add Cloudflare Turnstile later if it gets abused.
- **Exercise image licensing** (free-exercise-db provenance unclear): keep the landing's use minimal.

## Left to the builder

Exact copy, React Bits component choice, CSS approach, the demo scripts' timing, the phone frame's look, and section spacing — within the constraints and anti-goals above.
