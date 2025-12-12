# CDL Respawn Trainer — Black Ops 7

This is a starter web app (Vite + React) for training competitive Call of Duty spawn/respawn knowledge
based on the CDL Black Ops 7 map pool.

## Run locally

1. Install Node.js (>=18 recommended).
2. Copy `.env.example` to `.env` and fill Firebase values if you want analytics.
3. Install dependencies:
   ```
   npm install
   ```
4. Run dev server:
   ```
   npm run dev
   ```
5. Open the app at the logged local URL (e.g., http://localhost:5173).

## Notes

- Placeholder tactical map images are in `public/maps/` (transparent placeholders). Replace them with high-res tactical overlays.
- Firebase hooks are included in `src/utils/firebaseClient.js` — configure `.env` before using.
