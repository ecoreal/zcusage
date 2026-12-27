# Changelog

## 0.3.0 — Unreleased

- **Installs straight from Git.** A `prepare` script builds `dist/` on `npm install -g github:ecoreal/zcusage`, so the `zcusage` command works before the first registry release.
- **No startup noise.** The `node:sqlite` experimental warning is filtered in the new `bin/zcusage.js` entry point; other warnings are still shown.
- **README demo.** A recorded `daily` + `model` session against a synthetic database.

## 0.2.0

- Per-model latency and reliability columns, tool-call statistics, `--pricing` table support, JSONL rollout fallback.
