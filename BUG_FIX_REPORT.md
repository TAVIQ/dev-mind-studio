# DevMind Studio — Bug Fix Report

## Fixed Issues

### 1. Open VSX Marketplace Search Returns HTTP 500 When Offline
- **Feature:** Extension Marketplace (`/api/v1/extensions/marketplace/search`)
- **Expected Behavior:** When the Open VSX Registry (`https://open-vsx.org/api/-/search`) is unreachable (e.g., offline mode or restricted network), the endpoint should degrade gracefully without crashing or returning a 500 Internal Server Error.
- **Actual Behavior:** `fetch(openVsxUrl)` threw a network error, which was caught and returned as HTTP `500`, causing the E2E test `Open VSX Live Marketplace search endpoint responds` to fail (`500 !== 200`).
- **Root Cause:** The `catch` block in `server.ts` (lines 838–840) returned `res.status(500).json(...)` for all errors, including offline/network-unreachable errors.
- **Applied Fix:** Updated `server.ts` lines 838–846 to return HTTP `200` with `{ total: 0, extensions: [], offline: true, warning: ... }` when the registry is unreachable.
- **Verification:** Rebuilt `dist-server/server.cjs` via `npm run build:server` and ran `npm test` — all 23/23 tests passed.
