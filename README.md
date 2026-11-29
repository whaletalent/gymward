# Gymward

A gym workout tracker that turns every set into XP: plan your A/B/C split, log each set, beat your records and level up with your friends.

[![CI](https://github.com/whaletalent/gymward/actions/workflows/ci.yml/badge.svg)](https://github.com/whaletalent/gymward/actions/workflows/ci.yml)
[![Deploy](https://github.com/whaletalent/gymward/actions/workflows/deploy.yml/badge.svg)](https://github.com/whaletalent/gymward/actions/workflows/deploy.yml)

**▶ Landing page: https://whaletalent.github.io/gymward/**

![The Gymward landing page: the headline "Every set earns XP." next to an athlete holding a dumbbell, with a level-6 XP bar](docs/readme/landing.webp)

![Seven app screens: the A/B/C workout plan, a live set log, the rest timer with a new-PR toast, the workout summary with +400 XP, the achievements tree, an exercise page with instructions and calorie estimate, and the friends leaderboard](docs/readme/app-screens.webp)

> The app screens above are the landing page's interactive replicas of the app, rendered from the same components the page uses.

## What it is

Gymward is a mobile app (Android first, iOS-ready) for people who train at the gym. Every set you log earns XP; workouts, streaks and personal records level you up, unlock achievements and move you up a leaderboard with your friends. The app is still in development, so the landing page collects a waitlist.

The app and the landing page are in **English and Brazilian Portuguese**. The language follows the device or browser (any Portuguese locale gets pt-BR, everything else English), and can be changed in the app's profile or with the EN/PT switch on the page.

## Features

| Area             | What it does                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Plans**        | Build workouts (A, B, C…) from a catalog of ~970 exercises with photos and instructions; drag to reorder.                |
| **Sessions**     | Log weight × reps set by set, rest timer between sets, PR detection, calorie estimate from body weight.                  |
| **Progression**  | XP per set and per workout, levels, streaks with a daily reminder, 24 achievements in bronze/silver/gold.                |
| **Social**       | Usernames, friend requests (with push notifications), global and friends leaderboards.                                   |
| **Assessment**   | Optional assessment (weight, height, birth date, sex, activity level, goal, experience) that personalises the estimates. |
| **Landing page** | Animated marketing page with live app demos and a waitlist stored in Supabase.                                           |

## Repository layout

| Path        | What                                                                                    |
| ----------- | --------------------------------------------------------------------------------------- |
| `app/`      | The mobile app: Expo 54, React Native 0.81, expo-router                                 |
| `landing/`  | The landing page: Vite + React, deployed to GitHub Pages                                |
| `supabase/` | Database migrations, seeds and local Supabase config (Postgres, Auth, Storage)          |
| `tools/`    | One-off scripts: exercise-catalog import and translation, exercise images, brand assets |
| `docs/`     | Design notes, specs and implementation plans                                            |

## Tech stack

| Library                                                                                | Why                                                   |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [Expo](https://expo.dev) 54 + React Native 0.81 + expo-router                          | The mobile app                                        |
| [Supabase](https://supabase.com)                                                       | Auth, Postgres (with RLS), Storage and push triggers  |
| [TanStack Query](https://tanstack.com/query) + [Zustand](https://zustand.docs.pmnd.rs) | Server state and local state (active workout, drafts) |
| [styled-components](https://styled-components.com) + Reanimated + Gesture Handler      | Styling, animation and gestures                       |
| [i18next](https://www.i18next.com) + expo-localization                                 | App translations (en, pt-BR)                          |
| Expo Notifications + Firebase Cloud Messaging                                          | Streak reminders and friend-request pushes            |
| [Vite](https://vite.dev) + React 19 + [Motion](https://motion.dev)                     | The landing page                                      |
| [Vitest](https://vitest.dev) + Testing Library, `node:test`                            | Landing tests; translation parity tests for the app   |
| [free-exercise-db](https://github.com/yuhonas/free-exercise-db)                        | Source of the exercise catalog (public domain)        |
| ESLint, Prettier, TypeScript (strict)                                                  | Linting, formatting, types                            |
| GitHub Actions                                                                         | CI and the landing page deploy to GitHub Pages        |
| EAS Build                                                                              | Android builds (`app/eas.json`)                       |

## Run locally

Requires Node 24 (see `.nvmrc`), Docker and the [Supabase CLI](https://supabase.com/docs/guides/cli).

```bash
nvm use
npm run setup            # installs the root, app and landing dependencies

# Backend
supabase start
supabase migration up    # never `supabase db reset`: it wipes every account

# App (Expo Go or a dev build on a phone on the same network)
cp app/.env.example app/.env   # fill in the URL/anon key from `supabase status`
npm run app

# Landing page on http://localhost:5173
cp landing/.env.example landing/.env
npm run dev
```

A detailed guide for running the app on a phone (network, tunnel, USB) is in [`COMO_RODAR.md`](COMO_RODAR.md) (Portuguese).

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run setup`     | Install all dependencies (root, `app/`, `landing/`) |
| `npm run app`       | Start the Expo dev server for the app               |
| `npm run dev`       | Start the landing page dev server                   |
| `npm run build`     | Build the landing page into `landing/dist/`         |
| `npm test`          | Landing tests and the app's translation checks      |
| `npm run typecheck` | Type-check the app and the landing page             |
| `npm run lint`      | Lint with ESLint                                    |
| `npm run format`    | Format with Prettier                                |

## Deploy

- **Landing page:** every push to `main` that touches `landing/` runs [`deploy.yml`](.github/workflows/deploy.yml), which builds it with the Pages base path and publishes it to GitHub Pages. The waitlist reads the `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` repository variables (both public by design).
- **App:** built with EAS (`eas build --profile preview` for an installable APK, `production` for the Play Store bundle). Apply new migrations to the hosted Supabase project before shipping a build that needs them.

## License

[MIT](LICENSE)
