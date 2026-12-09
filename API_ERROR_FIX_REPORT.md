# DevMind Studio — API Token Limit & Empty Model Response Fix Report

**Date:** 2026-12-09
**Environment:** Windows (PowerShell, Node.js, sandboxed without external internet access)

## 1. Root Causes & Applied Fixes

### Issue 1: NVIDIA / Reasoning Model Empty Response
- **Root Cause:** In `server/modelGateway.ts`, `invokeProviderHttp()` only read `choices[0].message.content`, ignoring `message.reasoning_content` and `message.reasoning` returned by reasoning models (e.g. NVIDIA NIM `deepseek-ai/deepseek-r1`). Additionally, `testConnection()` used `maxTokens: 16`, which is too small for reasoning models to emit final `content`.
- **Fix (`server/modelGateway.ts`):**
  - Added `reasoning_content` and `reasoning` fallback when `message.content` is empty/null.
  - Increased `testConnection()` `maxTokens` from `16` to `64`.

### Issue 2: OpenRouter Prompt Tokens Limit Exceeded (`2331 > 849`)
- **Verified Existing Handling (`server/modelGateway.ts`):** `invokeProviderHttp()` already includes automatic 402/400 `can only afford N` max-token clamping (`affordabilityRetriesLeft`). When a provider's hard prompt-token limit is exceeded, the actual provider error is surfaced clearly without bypassing provider restrictions.

## 2. Verification Results
- `npm run lint` (`tsc --noEmit`): **PASS** (0 errors)
- `npm run build:server`: **PASS** (`dist-server/server.cjs`, 2461.1 KB)
- `npm test` (`node scripts/test-e2e-workflows.mjs`): **PASS (23/23)** (including `LLM config update activates API key & recovers from token-affordability 402 limit`)
- Live External Cloud AI Calls (NVIDIA NIM, OpenRouter, Gemini, etc.): **NOT TESTED** (requires external internet + user-provided API keys)
