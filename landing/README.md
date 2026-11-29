# Gymward landing (v2)

Vite + React + TypeScript.

- Run: `npm i && npm run dev`
- Test: `npm test`
- Build: `npm run build` (output in `dist`)

Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.

## Deploy (Vercel)

- Root directory: `landing`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: set both `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`

## React Bits

Components copied from [reactbits.dev](https://reactbits.dev) into `src/components/bits/` (no WebGL/three.js):

- `CountUp` (TS + CSS variant, from `https://reactbits.dev/r/CountUp-TS-CSS`): the "870+" count-up next to the exercise library feature. Uses `motion`, already a dependency; skips straight to the final value under `prefers-reduced-motion`.
