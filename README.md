# HQ CI — private-project validation runner

This repository contains **automation only**. The Dad Bod HQ and Home HQ source repositories remain private.

## Current operating model

- Runs only when the repository owner manually dispatches the workflow.
- Validates only fixed, already-approved open pull requests:
  - Dad Bod HQ PR #166 (full suite)
  - Dad Bod HQ documentation PR #162 (full suite)
  - Dad Bod HQ security/migrations PR #164 (full suite)
  - Dad Bod HQ ingest validation PR #165 (full suite)
  - Dad Bod HQ Journey levelling PR #160 (full suite)
  - Dad Bod HQ privacy-safe publish PR #161 (full suite)
  - Home HQ PR #9 (scaffold checks only)
  - Home HQ PR #7 (isolated earning-transaction integration suite)
  - Home HQ PR #10 (child PIN/session Deno + PostgreSQL tests)
  - Home HQ PR #11 (no-fines and Theo participation Node regression tests)
- Fetches the pull-request head from the private repository using a narrowly scoped read-only secret.
- Removes the credential from the job environment before any validation script executes.
- Executes validation on a fresh GitHub-hosted runner.
- Prints only the target, exact commit SHA, and pass/fail result. Test output is captured privately on the ephemeral runner and discarded.
- Does not upload source, logs, artifacts, caches, or test output.
- Does not deploy, write to either private repository, access Supabase, or access Render.
- Does not run on public pull requests, pushes, schedules, or arbitrary user-supplied repository/ref values.

## Why this repository is public

GitHub provides standard hosted runner minutes without charge for public repositories. The public repository therefore holds only the workflow and operating notes; private application code is fetched temporarily at run time and is never committed here.

Public runner use is not an unlimited guarantee: GitHub still applies concurrency, execution-time, API, and abuse controls.

## Setup status

The owner has configured the fine-grained read-only token as the repository Actions secret `PRIVATE_REPO_READ_TOKEN`. It is restricted to the two repositories above with Contents: Read-only. Do not recreate, broaden, or paste the token into chat.

To run a validation again, open **Actions → Private HQ PR validation → Run workflow** and select `dad-bod-hq`, `dad-bod-docs`, `dad-bod-security`, `dad-bod-ingest`, `dad-bod-journey`, `dad-bod-publish`, `home-hq`, `home-hq-earning` or `home-hq-child-access` or `home-hq-no-fines`. The workflow remains manual-only.

Latest verified runs:
- [Dad Bod HQ PR #166 — full validation passed](https://github.com/GrayMaxi/Hq-ci/actions/runs/48278937457).
- [Home HQ PR #9 — scaffold validation passed](https://github.com/GrayMaxi/Hq-ci/actions/runs/48279435850).

## Validation scope

- Home HQ PR #11: runs the existing Node test suite and syntax check against the no-fines correction branch. It verifies the six rules-engine tests and three Theo/no-fines regressions; it does not connect to Supabase or Render.

- Dad Bod HQ: runs the existing `scripts/ci/validate.sh` shared full suite, including Node checks, Deno checks/tests, and PostgreSQL 17 migration replay.
- Home HQ PR #9: runs the existing `scripts/ci/validate-scaffold.sh` only. This is the reviewed public deployment scaffold/privacy boundary, **not** a functional or security validation of the private family application.
- Home HQ PR #7: runs the synthetic PostgreSQL 17 earning-transaction integration suite against a disposable local database; it does not connect to live Supabase.
- Home HQ PR #10: runs Deno Edge Function type checks, child-session/PIN helper tests, and a synthetic PostgreSQL 17 child-access suite; it does not receive live Supabase secrets or family data.

A failed validation is reported as failed without exposing raw test output in public logs. Detailed failure diagnosis must be performed in a trusted private environment; do not weaken log suppression to expose private source or data.

## Safety constraints

- Keep this repository's default branch owner-controlled.
- Do not add `pull_request`, `pull_request_target`, or push-triggered workflows that can access the private token.
- Do not add untrusted inputs that select arbitrary repositories, refs, commands, or scripts.
- Never add source files, private logs, test fixtures, application data, credentials, or build artifacts here.
- Keep the token read-only and limited to the two repositories above.
- Revoke the token if this repository or its default-branch workflow is compromised.


The `dad-bod-docs` target is fixed to Dad Bod HQ PR #162. It runs the same existing full Dad Bod validation suite against that documentation branch; it does not validate any other PR or arbitrary ref. This target has been added but has not yet been dispatched.


The fixed `dad-bod-security` and `dad-bod-ingest` targets validate Dad Bod HQ PR #164 (owner-scoped FK / migration ACL hardening) and PR #165 (source-event input validation), respectively, using the same full suite. They were added on 9 December and still require manual dispatch; no run is claimed.


The fixed `home-hq-earning` target fetches Home HQ PR #7 and runs `scripts/ci/validate-earning-transaction.sh` against the helper's disposable PostgreSQL 17 service. The suite creates only synthetic fixtures, applies the draft earning SQL in the isolated test database, and exercises authorisation, week boundaries, idempotency, the $5 cap, owner-consistent foreign keys, rollback and concurrent approvals. It does not connect to live Supabase. The target is prepared but has not yet been dispatched; do not claim the draft SQL has passed runtime tests until the run succeeds.


The fixed `home-hq-child-access` target fetches Home HQ PR #10 and runs Deno type checks and lint for all child access Edge Functions (including logout), child session/PIN/API-key helper tests, `bash -n` on the integration script, and `scripts/ci/validate-child-access.sh` against the disposable PostgreSQL 17 service. It receives no production Supabase URL, API key, signing secret, PIN or household data. The target is prepared but has not been manually dispatched; it does not constitute a test pass.


The fixed home-hq-no-fines target fetches Home HQ PR #11 and runs npm test plus npm run check. It validates removal of fine workflow code and retention of Theo's non-financial participation track. It uses no live Supabase credentials or family data. The target is prepared but has not been manually dispatched; no hosted test pass is claimed.


The fixed dad-bod-publish target is intentionally separate from the full Dad Bod validation suite: it fetches only Dad Bod PR #161 and runs the static publish whitelist/privacy fixture, owner-scoped Hevy adapter transform/pagination/isolation tests, approved-programme loader/validation tests, PWA/offline regression and an isolated PostgreSQL test of the owner-scoped Hevy routine-snapshot table/RPC. It does not access live Supabase or Render and does not deploy. This avoids invoking scripts/ci/validate.sh on a branch that does not carry that full-suite harness.


### Target inventory clarification — 10 December 2026

There are ten fixed manual targets in the workflow: Dad Bod PRs #166/#162/#164/#165/#160/#161 and Home HQ PRs #9/#7/#10/#11. Only Dad Bod #166 (full suite + PostgreSQL 17 replay) and Home HQ #9 (public scaffold checks only) have successful runs so far. The other eight targets remain manual-only and unrun; see `docs/EXECUTION-REGISTER.md` for the current PR-head snapshot and exact scope. Native Actions jobs failing before steps are not code-test failures.
