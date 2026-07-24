# AgroGemma — Offline Crop Disease Assistant

A Next.js (App Router) + Tailwind CSS build of the AgroGemma UI: a marketing
landing page plus the full in-app flow (Home → Scan → AI Analysis →
Diagnosis Results → History), responsive from mobile up to desktop, with
Framer Motion animations throughout.

## Quick start

```bash
npm install
cp .env.local.example .env.local   # already done for you, edit if needed
npm run dev
```

Open http://localhost:3000. `/` is the landing page, `/dashboard` is the
app itself.

## Folder structure

Kept as close to a plain React project as Next's App Router allows:

```
src/
  app/                     routes only — thin pages, no logic
    page.js                landing page
    (app)/                 the actual product, behind a shared shell
      layout.js
      dashboard/page.js    "Good Morning" home screen
      scan/page.js         camera capture (real getUserMedia + gallery)
      analyzing/page.js    on-device "AI analysis" progress screen
      results/page.js      diagnosis results
      history/page.js      scan history
  components/
    landing/               landing page sections
    app/                   in-app shell, nav, cards
    ui/                    Button, Badge, LeafMark — shared atoms
  lib/
    api/                   axios setup (see below)
    ai/                    the on-device "Gemma" diagnosis engine
    context/               AppContext (language, connectivity, history)
    utils/                 small helpers
  data/                    disease knowledge base + seed history
```

## Connecting the real backend

Everything already talks through one file: **`src/lib/api/endpoints.js`**.
Every screen calls `historyApi.list()`, `historyApi.save()`, etc. — never
axios directly — so wiring up the real backend is two steps:

1. In `.env.local`, set:
   ```
   NEXT_PUBLIC_API_BASE_URL=https://your-real-api.com/api
   NEXT_PUBLIC_USE_MOCK_API=false
   ```
2. Make sure your backend's routes match what `endpoints.js` expects
   (`GET /diagnoses`, `POST /diagnoses`, `DELETE /diagnoses/:id`,
   `POST /diagnoses/sync`, `POST /feedback`) — or edit the paths in that
   file to match whatever routes your backend actually uses.

That's it. No component needs to change. `src/lib/api/client.js` is a
preconfigured axios instance with a base URL, timeout, auth-token
injection (reads `localStorage.agrogemma_token` automatically if you add a
login flow later), and normalized error handling (flags network/offline
errors specifically, which the UI already expects).

Until a backend exists, `NEXT_PUBLIC_USE_MOCK_API=true` (the default) routes
all of the above through `src/lib/api/mockAdapter.js`, which persists to
`localStorage` so the app is fully usable — history included — with zero
network calls.

## Where the actual Gemma model plugs in

`src/lib/ai/diagnosisEngine.js` → `runLocalDiagnosis(image, { onStage })` is
the single seam for on-device inference. Right now it simulates staged
progress and returns a result picked from `src/data/diseaseKnowledge.js`.
When the quantized Gemma runtime is ready (MediaPipe LLM Inference,
llama.cpp WASM, a native bridge, etc.), replace the body of that function
with the real inference call and keep the same signature — the analyzing
screen, results screen, and history already consume its output shape as-is.

## Notes

- The camera screen (`/scan`) uses real `getUserMedia` with a graceful
  fallback (gallery picker / seeded demo result) if permission is denied or
  no camera exists — useful for testing on desktop.
- Language switching (English / Pidgin / Yoruba) is app-wide via
  `AppContext` and currently drives the UI label + a simulated audio
  playback state on the results screen; wire real TTS audio into the
  `playing` state in `results/page.js` when ready.
- Diagnosis history persists in `localStorage` via the mock adapter, so
  refreshing the app keeps prior scans.
