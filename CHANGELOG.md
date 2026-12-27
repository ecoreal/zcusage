# Changelog

## 0.3.0 — Unreleased

- **Installs straight from Git.** The bundled `dist/cli.js` is committed, so `npm install -g github:ecoreal/zcusage` (and `npx github:ecoreal/zcusage`) work before the first registry release; CI fails if `dist/` is stale (`npm run build:check`).
- **No startup noise.** The `node:sqlite` experimental warning is filtered in the new `bin/zcusage.js` entry point; other warnings are still shown.
- **README demo.** A recorded `daily` + `model` session against a synthetic database.

## 0.2.0

- Per-model latency and reliability columns, tool-call statistics, `--pricing` table support, JSONL rollout fallback.
