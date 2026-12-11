# DevMind Studio — Test Report

**Date:** 2026-12-09
**Environment:** Windows (PowerShell, Node.js, sandboxed without external internet access)

## Summary of Test Runs

| Check / Suite | Command | Result | Details |
| :--- | :--- | :--- | :--- |
| TypeScript Lint | `npm run lint` (`tsc --noEmit`) | **PASS** | 0 type errors across frontend, backend, and shared types. |
| Frontend Production Build | `npm run build` (`vite build`) | **PASS** | Built `dist/` in 1.79s–2.85s, PWA service worker (`dist/sw.js`) generated (21 precache entries). |
| Backend Server Bundle | `npm run build:server` | **PASS** | Bundled standalone production server to `dist-server/server.cjs` (2458.7 KB). |
| End-to-End & Packaging Suite | `npm test` (`node scripts/test-e2e-workflows.mjs`) | **PASS (23/23)** | All 23 E2E tests passed after fixing offline handling in `/api/v1/extensions/marketplace/search`. |
| Windows EXE Packaging | `npm run build:win` | **PARTIAL / BLOCKED** | `vite build`, `build:server`, `ensure-win-icon`, and `npm test` all passed. `electron-builder` failed with `HTTPError: Response code 403 (Forbidden)` while attempting to download Electron/winCodeSign assets in the offline sandbox. |

## Detailed E2E Test Results (`scripts/test-e2e-workflows.mjs`)
1. Production `dist/` and `dist-server/server.cjs` artifacts exist — **PASS**
2. Windows multi-resolution `icon.ico` header is valid — **PASS**
3. Electron `main.cjs` and `preload.cjs` pass Node syntax validation — **PASS**
4. `electron-builder.yml` references valid artifact templates and unpacked bundles — **PASS**
5. `GET /api/v1/health` returns 200 OK — **PASS**
6. `GET /` serves production SPA HTML and static PWA assets — **PASS**
7. Unauthenticated requests to protected routes & SSE are rejected with 401 — **PASS**
8. Malformed JSON payload returns clean 400 JSON error — **PASS**
9. Auth login creates session and `GET /api/v1/auth/session` validates it — **PASS**
10. Real-time SSE event stream connects with authenticated session token — **PASS**
11. Projects CRUD, file save/delete, path-traversal guard, AST reindex & hybrid search — **PASS**
12. Security Center detects CWE issues in repository files — **PASS**
13. Extension Host lifecycle (list, toggle, activate, execute command) — **PASS**
14. Engineering Task workflow: create, priority filter, priority update, approval/rollback — **PASS**
15. Repository Chat and Debugging Center analyze real repository context — **PASS**
16. Laptop LLM Profile, Model Activation & Full Bug Audit return step-by-step fix guidance — **PASS**
17. Policy Engine enforces immutable `access_secrets` guard, Budget & Audit endpoints work — **PASS**
18. Integrated Terminal Runner handles shell commands, `cd` navigation, and audit logs — **PASS**
19. Open VSX Live Marketplace search endpoint responds — **PASS** (after fix)
20. LLM config update activates API key & recovers from token-affordability 402 limit — **PASS**
21. Supabase auth config & verification endpoints validate requests cleanly — **PASS**
22. Security penetration defenses: SSRF, headers, origin guard, path protection, terminal sandbox & passcode lockout — **PASS**
23. State persists cleanly to writable `%APPDATA%`-equivalent directory & Logout revokes session — **PASS**
