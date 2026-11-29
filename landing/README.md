# Gymward landing (v2)

Vite + React + TypeScript.

- Run: `npm i && npm run dev`
- Test: `npm test`
- Build: `npm run build` (output in `dist`; set `BASE_PATH=/gymward` to build for GitHub Pages)

Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Languages

English (`en`, fallback) and Brazilian Portuguese (`pt-BR`). All copy lives in `src/i18n/en.ts` and
`src/i18n/pt-BR.ts`; both must have the same keys (checked by the compiler and by `src/i18n/i18n.test.tsx`).
Components read it with `useI18n()` and format numbers with its `num()` (Intl).

The language is picked in this order: `?lang=en|pt` → the visitor's choice in the header (saved in
localStorage as `gymward.lang`) → any Portuguese entry in `navigator.languages` → English. The inline
script in `index.html` repeats this before first paint so `<html lang>` is right; the app then keeps
`<html lang>`, the title, the description and the og tags in sync.

## Deploy

GitHub Pages, from the repo root workflow `.github/workflows/deploy.yml` on every push to `main` that touches `landing/`. Public files must be referenced through `asset()` (`src/lib/asset.ts`) or `%BASE_URL%` in `index.html` so they work under `/gymward/`.

## React Bits

Components copied from [reactbits.dev](https://reactbits.dev) into `src/components/bits/` (no WebGL/three.js):

- `CountUp` (TS + CSS variant, from `https://reactbits.dev/r/CountUp-TS-CSS`): the "870+" count-up next to the exercise library feature. Uses `motion`, already a dependency; skips straight to the final value under `prefers-reduced-motion`.
