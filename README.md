# Vibe Pipeline Test Repo

Purpose: exercise the full Vibecodr import/build pipeline with a **combo** project (frontend + `src/server/` pulses), container builds, pnpm lockfile, and pulse delegation from the runtime bridge.

## What this repo exercises
- **Container build path** via Vite (`vite.config.ts`, `package.json`, `pnpm-lock.yaml`)
- **Project type detection** (`combo`) via `src/server/*`
- **Pulse endpoint routing** via `src/server/echo.ts` and `src/server/users/[id].ts`
- **Runtime bridge → pulse delegation** via `window.vibecodrBridge.runPulse(...)`
- **Artifact output** to `dist/`

## Import & smoke instructions
1. Import the repo via GitHub (preferred) or ZIP.
2. In the import UI, choose **Build Mode: Container** (or leave Auto; Vite forces container).
3. After import completes, open the app and click **Run Pulse**.
   - If running inside Vibecodr, it will use `window.vibecodrBridge.runPulse`.
   - Otherwise it falls back to `/api/echo`.

## Optional: configure a real pulse ID
Set `VITE_PULSE_ID` in the environment used for the build to point at a real pulse:
```
VITE_PULSE_ID=pls_abc123
```

## Files of interest
- `src/App.tsx` — UI + pulse delegation test
- `src/server/echo.ts` — simple POST pulse
- `src/server/users/[id].ts` — dynamic pulse route
- `vibecodr.json` — explicit container build config

