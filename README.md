## CURRENT Hq-ci AUDIT CORRECTION — 23 DECEMBER 2026, 21:55 PERTH

- Hq-ci PR #28 remains OPEN / DRAFT / UNMERGED, 2 ahead / 0 behind main, two documentation-only paths; no current-head CI/status check.
- Run #147 fetched the exact current Home HQ PR #31 head b879bd674a14c60ab051cc7363f4121d1b098dc4 and failed because the test set local role authenticated and directly SELECTed public.tasks. That denial is expected under the private/RLS design; classify this as a test-harness verification-path defect, not a proven runtime application defect. Verify through the approved RPC or privileged fixture context. No test/source change was made.
- Dad Bod Hq-ci #151 remains the exact-source local Supabase/browser validation for source/test SHA 08ed2e895be6d46d9cace89e75ebd477f5e875db. Current Dad Bod PR #194 changes since that SHA are documentation-only; no rerun is warranted solely for docs.
- CP-073 remains controlling: adult-owner-only controlled private-beta/launch acceptance; junior accounts and daughter's real acceptance post-launch. CP-071 ephemeral tunnel remains rejected.
- The rejected CP-071 workflow is still technically manually dispatchable. Do not dispatch it or modify workflow code without separate approval.
- No workflow dispatch, code change, deployment, hosted-data mutation, paid resource or public release occurred.

See the third-pass Record-Integrity Audit on Dad Bod HQ PR #194 for cross-workstream evidence.

---

# HQ CI — private-project validation runner

This public repository contains **automation and operating notes only**. Dad Bod HQ and Home HQ application source remains private.

## Operating model

- Owner-controlled: the existing validation workflow supports (a) manual **Actions → Private HQ PR validation → Run workflow** with a fixed target choice, and (b) an exact-head request-file push on `main` for the three approved PR #194 integration suites. A historical Gate 9 workflow for temporary email-gated HTTPS/two-device acceptance exists but is REJECTED / DO NOT DISPATCH (CP-071/CP-072). It remains technically available through manual `workflow_dispatch`; no hard-disable guard is present, so operators must not select or dispatch it. The request-file push listens only to `dispatches/dad-bod-validation.txt`; it validates the full requested SHA and rejects unsupported targets or a moved PR head.
- The workflow accepts a fixed target choice only. It does not accept arbitrary repository names, branches, refs, commands or scripts.
- A narrowly scoped, read-only `PRIVATE_REPO_READ_TOKEN` fetches the approved private PR head. The credential is removed before validation begins.
- Tests run on a fresh GitHub-hosted Ubuntu runner with PostgreSQL 17, Node 22 and Deno where required.
- Private source, detailed logs, fixtures and artifacts stay on the ephemeral runner and are deleted. Public logs contain only target, fetched commit SHA and pass/fail.
- The workflow does not deploy, write to either private repository, or access live Supabase or Render.

## Current fixed targets

| Target | Private PR | Validation |
|---|---:|---|
| `dad-bod-security` | Dad Bod HQ #170 | Full Node/static validators, PostgreSQL 17 migration/ownership/ACL tests, Deno checks and Edge tests |
| `dad-bod-ingest` | Dad Bod HQ #171 | Full Dad Bod suite plus Deno ingest validation tests |
| `dad-bod-edge-hardening` | Dad Bod HQ #182 | Full Node/static validators, disposable PostgreSQL 17 migration and concurrency tests, Deno Edge Function type checks and unit tests for the isolated moderation/rate-limit hardening PR |
| `dad-bod-programme-preservation` | Dad Bod HQ #191 | Full Dad Bod Node/static validators, disposable PostgreSQL 17 programme-preservation branch tests and Deno Edge checks; isolated candidate only, not combined Edge/privacy integration |
| `dad-bod-static-publish-rollback` | Dad Bod HQ #190 | Isolated Node 22 static publish rollback, symlink/stale-path/allowlist regression and generated-artifact privacy checks; no live preview or database |
| `dad-bod-privacy-first` | Dad Bod HQ #181 | Full Node 22, disposable PostgreSQL 17 migration, Deno Edge type/unit and all checked-in Dad Bod Node validator/regression suites; no live preview or hosted services |
| `dad-bod-ingest-hardening` | Dad Bod HQ #189 | Full Node 22, disposable PostgreSQL 17 migration/concurrency, Deno Edge type/unit and checked-in validator/regression suites for streamed ingestion; no live preview or production services |
| `dad-bod-master-v23-seed` | Dad Bod HQ #192 | Full Dad Bod Node/static validators, disposable PostgreSQL 17 migration replay and Deno Edge checks for the canonical Master v23 programme-seed correction; no live services |
| `dad-bod-journey` | Dad Bod HQ #174 | Full Dad Bod regression suite |
| `dad-bod-publish` | Dad Bod HQ #181 | Current privacy-first beta candidate (built on PR #177); static publish allowlist, owner-scoped Hevy adapter, PWA/offline, migration validator, disposable PostgreSQL migration tests, exact generated dist allowlist and artifact privacy scan |
| `dad-bod-integration-candidate` | Dad Bod HQ #194 | Full Node 22 validators/regressions, disposable PostgreSQL 17 migration/concurrency, Deno Edge checks/unit tests, static allowlist build and generated-artifact privacy checks; isolated local Supabase and preview browser are separate targets |
| `dad-bod-atlas-cp236` | Dad Bod HQ #204 | Full Dad Bod Node/static validators, disposable PostgreSQL 17 migration/concurrency tests, Deno Edge checks/unit tests and static artifact privacy regression for the 2D atlas presentation change |
| `dad-bod-integration-supabase-local` | Dad Bod HQ #194 | Disposable local Supabase Auth/RLS/Storage/Edge plus authenticated synthetic-owner offline/reconnect and browser acceptance through a same-origin `/supabase` path proxy; loopback-only upstream, no hosted credentials or live project |
| `dad-bod-supabase-local` | Dad Bod HQ #181 | Same isolated local Supabase acceptance for the privacy-first parent branch |
| `dad-bod-anatomy` | Dad Bod HQ #155 | Historical anatomy browser target for the earlier 3D draft |
| `dad-bod-atlas-cp236-browser` | Dad Bod HQ #204 | CP-236-specific schematic/source validators, exposure-state regression and Chromium checks for 52 unique targets across 54 front/back paths, Hammered Steel no-data state, Red Hot helper state, front/back controls, mobile width and Enter/Space activation |
| `home-hq-cloud-foundation` | Home HQ #31 | Node 22 async-store, parent API, child API and cloud-config tests; preview/cloud UI and build-config syntax checks; all Edge Function type checks/unit tests; isolated PostgreSQL earning, parent CRUD/ACL and child-account task/session/credential tests |
| `dad-bod-hq` | Dad Bod HQ #166 | Historical full-suite target |
| `dad-bod-docs` | Dad Bod HQ #162 | Historical full-suite target |
| `home-hq` | Home HQ #9 | Public scaffold/privacy checks only |
| `home-hq-earning` | Home HQ #7 | Historical isolated earning-transaction integration suite |
| `home-hq-child-access` | Home HQ #10 | Historical child PIN/session Deno and PostgreSQL tests |
| `home-hq-no-fines` | Home HQ #11 | Historical no-fines and Theo participation Node regressions |
| `home-hq-doop-prereq` | Home HQ #12 | Historical Doop daily prerequisite Node regressions |

The existing validation workflow has two controlled trigger paths: manual `workflow_dispatch` for fixed targets, and the narrowly scoped exact-head request-file push for three PR #194 integration suites. The separate Gate 9 workflow is manual `workflow_dispatch` only and remains technically dispatchable despite being rejected; do not dispatch. A target's presence or successful dispatch does not itself prove acceptance; inspect the fetched private PR SHA, selected job, step results and skipped scopes.

## Why this repository is public

GitHub provides standard hosted runner minutes without charge for public repositories. The public repository therefore holds only this workflow and operating notes; private application code is fetched temporarily at run time and is never committed here.

Public runner use is not unlimited: GitHub still applies concurrency, execution-time, API and abuse controls.

## Setup status

The owner has configured the fine-grained read-only token as the Actions secret `PRIVATE_REPO_READ_TOKEN`. It is restricted to the two private repositories above with Contents: Read-only. Do not recreate, broaden or paste the token into chat.

To run a current validation, select the target matching the exact scope: `dad-bod-integration-candidate`, `dad-bod-atlas-cp236`, `dad-bod-atlas-cp236-browser`, `dad-bod-integration-supabase-local`, `dad-bod-supabase-local`, `dad-bod-security`, `dad-bod-ingest`, `dad-bod-journey`, `dad-bod-publish`, `dad-bod-anatomy`, `dad-bod-programme-preservation`, `dad-bod-static-publish-rollback`, `dad-bod-privacy-first`, `dad-bod-ingest-hardening`, `dad-bod-master-v23-seed` or `home-hq-cloud-foundation` from the manual workflow. The existing validation workflow remains manual-only.

Historical successful runs:
- [Dad Bod HQ PR #166 — full validation passed](https://github.com/GrayMaxi/Hq-ci/actions/runs/48278937457).
- [Home HQ PR #9 — scaffold validation passed](https://github.com/GrayMaxi/Hq-ci/actions/runs/48279435850).

These are historical PRs and do not validate the current targets above.

## Validation details

### Dad Bod full-suite targets

The current Dad Bod full suite runs every `scripts/validate-*.mjs` and `scripts/test-*.mjs` file present on the selected PR head, then `scripts/test-migrations-postgres.sh` against the disposable PostgreSQL 17 service. It also type-checks every Supabase Edge Function entry point and runs all Edge Function `*.test.ts` files with Deno. The run does not connect to live Supabase or Render.

### Dad Bod privacy publish target

The privacy target is deliberately separate from the full Dad Bod suite because its public source has intentionally removed static Hevy and programme references. It runs the migration validator, static publish whitelist (including fixture/symlink checks), owner-scoped Hevy adapter, PWA/offline tests and the PostgreSQL migration suite, including the private approved-programme preservation migration. It then builds the exact static artifact and verifies the generated dist contains only the ten approved runtime assets, no symlinks and no forbidden private programme/history or owner-specific movement fields. Finally, it runs the read-only Playwright/Chromium acceptance against the already-deployed isolated preview: manifest, self-hosted font delivery/rendering, service-worker control/cache, mobile overflow and offline unauthenticated sign-in gate. It does not deploy or connect to live Supabase/Render.

### Home HQ cloud foundation target

The Home HQ target runs Node 22 regression tests for the async store/local adapter, parent API, memory-only child API and public cloud-config generator. It syntax-checks the local preview, cloud portal, parent/child API clients and config build script. `scripts/ci/validate-edge-functions.sh` type-checks all Edge Function entry points and runs all shared Deno unit tests. It then creates three isolated disposable PostgreSQL 17 databases for the earning transaction, parent record/ACL and child-account task-completion, morning-XP, credential/session harnesses. PostgreSQL roles are cluster-global and are created idempotently; each suite's auth/public/private schemas and fixtures remain database-isolated. The target receives no production Supabase URL, API key, PIN, signing secret or family data. It does not apply migrations to live Supabase.

### Historical targets

- Home HQ #9 runs the reviewed public scaffold/privacy boundary only; it is not a functional or security validation of the private family application.
- Home HQ #7 runs synthetic earning-transaction integration tests.
- Home HQ #10 runs child-session/PIN helper tests and a synthetic child-access PostgreSQL suite.
- Home HQ #11 and #12 run their respective Node regression suites.

A failed validation is reported as failed without exposing raw test output in public logs. Detailed failure diagnosis must be performed in a trusted private environment; do not weaken log suppression to expose private source or data.

## Safety constraints

- Keep this repository's default branch owner-controlled.
- Do not add `pull_request` or `pull_request_target` triggers. The existing push trigger is restricted to the owner-maintained `dispatches/dad-bod-validation.txt` file on `main`, validates an exact PR #194 SHA, and accepts only the three fixed integration targets. Do not broaden it to arbitrary refs, repositories, commands or scripts.
- Do not add untrusted inputs that select arbitrary repositories, refs, commands or scripts.
- Never add source files, private logs, test fixtures, application data, credentials or build artifacts here.
- Keep the token read-only and limited to the two private repositories above.
- Revoke the token if this repository or its default-branch workflow is compromised.


### Dad Bod programme-preservation candidate

The `dad-bod-programme-preservation` target fetches only the fixed Dad Bod HQ PR #191 head and reuses the existing full `dad-bod` validation job with a disposable PostgreSQL 17 service, Node 22 and Deno. It runs every validator/regression script on that isolated PR head, including the programme payload validator and fail-closed migration harness. It does not connect to live Supabase or Render, apply a migration, deploy, or merge. It does not validate the eventual combined PR #187 Edge-hardening + PR #191 programme-preservation integration; that remains a separate reconciliation gate. The target is manual-only and has not been dispatched.


### Dad Bod privacy static-publish rollback target

The `dad-bod-static-publish-privacy-rollback` target fetches only the fixed Dad Bod HQ PR #193 head, which ports rollback-protected artifact promotion into the newer PR #181 privacy builder while preserving its 15-file runtime allowlist. It runs the full Dad Bod Node 22 / disposable PostgreSQL 17 / Deno suite, including stale stage/backup and injected promotion-failure regressions. It does not access live Supabase or Render and does not deploy. It is manual-only and has not been dispatched.

### Dad Bod static publish rollback target

The `dad-bod-static-publish-rollback` target fetches only the fixed Dad Bod HQ PR #190 head and runs the static build shell syntax check, Node 22 whitelist/rollback regression (including symlink and stale staging/backup fixtures), allowlist build and generated-artifact privacy regression. It deliberately does not run live-preview browser acceptance or connect to Supabase/Render. It is manual-only and has not been dispatched.


### Dad Bod privacy-first validation target

The `dad-bod-privacy-first` target fetches only the fixed Dad Bod HQ PR #181 head and reuses the existing full `dad-bod` suite: every `scripts/validate-*.mjs` and `scripts/test-*.mjs`, the disposable PostgreSQL 17 migration harness, and Deno Edge Function type/unit tests. It does not run the live Render preview browser acceptance target and does not connect to production Supabase/Render. It is manual-only and has not been dispatched.


### Dad Bod streamed-ingestion validation target

The `dad-bod-ingest-hardening` target fetches only the fixed Dad Bod HQ PR #189 head and runs the existing full `dad-bod` suite with Node 22, disposable PostgreSQL 17 and Deno Edge checks. It is manual-only, validates PR #189 in isolation atop PR #187, and does not access live Supabase/Render or the live preview.


### Dad Bod canonical Master v23 programme-seed target

The `dad-bod-master-v23-seed` target fetches only the fixed Dad Bod HQ PR #192 head and runs the existing full `dad-bod` suite: Node 22 validators/regressions, disposable PostgreSQL 17 migration replay and Deno Edge type/unit tests. This specifically validates the corrected pending programme-preservation migration and exact Master v23 session-order assertions. It is manual-only and does not connect to live Supabase/Render, apply migrations, deploy or merge.


### Dad Bod CP-236 atlas browser target

The `dad-bod-atlas-cp236-browser` target fetches only Dad Bod HQ PR #204. It runs the CP-236 schematic coverage/source crosswalk/movement-map validators, the synthetic exposure-state regression and a dedicated Chromium browser test for 52-region rendering, neutral Hammered Steel with no records, Red Hot helper state, front/back view controls, 390px viewport fit and Enter/Space activation. It does not reuse the historical anatomy suite, which remains pinned to PR #155 and its separate 3D/CP3 artefacts. This target is manual-only, uses a fixed PR mapping and does not connect to live Supabase/Render, merge or deploy. Browser evidence from this runner does not replace physical Android, screen-reader or owner visual acceptance.

### Dad Bod combined privacy / Edge / Hevy integration candidate

The `dad-bod-integration-candidate` target fetches only the fixed Dad Bod HQ PR #194 head and reuses the existing full `dad-bod` validation suite: Node 22 validators/regressions, disposable PostgreSQL 17 migration/concurrency tests and Deno Edge type/unit tests. The candidate combines the privacy baseline and Master v23 preservation with the Edge hardening migration, bounded streaming ingestion, Hevy source identity validation and rollback-safe static publishing. The fixed target is available through the owner-controlled manual workflow and the exact-SHA request-file push path. Latest core/full-suite run [#149](https://github.com/GrayMaxi/Hq-ci/actions/runs/51289344491) passed after fetching Dad Bod HQ PR #194 at exact source `ee383dd1060939fe5808bd5d2f74c310a806e6b0`. It passed the full Node/static validators and regressions, disposable PostgreSQL 17 migration/concurrency suite, Deno Edge type/unit checks, static allowlist build and generated-artifact privacy validation. Local Supabase/browser run #150 passed at the same source; latest local Supabase/browser run [#151](https://github.com/GrayMaxi/Hq-ci/actions/runs/51290443839) passed at exact source/test SHA `08ed2e895be6d46d9cace89e75ebd477f5e875db`, including the 17 KiB / HTTP 413 regression. The only source/test delta between `ee383dd` and `08ed2e8` is the six-line local Supabase test assertion; app source is unchanged. Current PR #194 head has documentation-only changes beyond that tested source. These targets do not connect to hosted Supabase or Render, merge or deploy.


## REJECTED historical Gate 9 ephemeral HTTPS two-device workflow — DO NOT DISPATCH

**Operational hazard:** the manual `workflow_dispatch` trigger still exists. It is not disabled by this documentation. Do not dispatch it; a separate reviewed workflow change is needed to make the rejection technically non-dispatchable.

The separate `Gate 9 ephemeral HTTPS two-device acceptance` workflow is retained for historical evidence only. It is REJECTED / DO NOT DISPATCH and must not be used as an active test path. It uses the existing read-only `PRIVATE_REPO_READ_TOKEN` and the owner-configured `GATE9_ALLOWED_EMAIL` Actions secret. Never paste either secret into chat, workflow inputs, commits or logs.

This workflow is merged but is retained for historical evidence only. **Do not dispatch it.** The owner rejected the 12-minute tunnel method (CP-071/CP-072). CP-073 further supersedes the daughter/two-phone acceptance timing: technical pre-launch is adult-only and does not require physical-device acceptance; adult owner acceptance occurs in the controlled private-beta/launch phase; junior accounts and the daughter's real acceptance are post-launch. The historical workflow details below are documentation of what it would do, not operating instructions.

Historical scope only: the workflow has not been approved for dispatch and must not be used. No Gate 9 completion is claimed from its existence. See CP-073 for current acceptance sequencing.


## CP-073 supersession — 23 December 2026
The earlier owner-and-daughter acceptance wording in this file is superseded only as to daughter participation and physical-device timing. Current owner direction: complete independent technical pre-launch without daughter/junior accounts or two-phone testing; first controlled private-beta/launch acceptance is adult-owner-only; physical-device/two-phone testing occurs in that launch phase; guardian-linked junior accounts and the daughter's real acceptance remain post-launch. Preserve the junior product requirement, do not create a child account or falsify age under current provider policy, and do not dispatch CP-071. Public release remains separately owner-approved. See Dad Bod HQ [CP-097](https://github.com/GrayMaxi/dad-bod-hq/blob/integration/privacy-hevy-static-2026-12-16/docs/CP-097-TIMESTAMPED-REQUEST-REGISTER-AUDIT-AND-LAUNCH-PHASE-RECONCILIATION-2026-12-23.md) and Hq-ci [CP-073](docs/CP-073-GATE9-ADULT-ONLY-LAUNCH-PHASE-ACCEPTANCE-2026-12-23.md).


## CP-103 continuation — Dad Bod exact-head hardening and isolated local acceptance (23 December 2026)

- PR #194's authenticated Hevy routine-mapping endpoint now uses the shared bounded JSON parser with a 16 KiB request limit; oversized requests return HTTP 413. The request-contract regression and isolated local Supabase integration regression cover this boundary.
- Run [#149](https://github.com/GrayMaxi/Hq-ci/actions/runs/51289344491), job `158436294665`, fetched exact PR #194 SHA `ee383dd1060939fe5808bd5d2f74c310a806e6b0` and passed the full Node/static, PostgreSQL 17, Deno Edge and generated-artifact suite.
- Run [#150](https://github.com/GrayMaxi/Hq-ci/actions/runs/51289845314), job `158437976342`, fetched the same exact SHA and passed isolated local Supabase Auth/RLS/Storage/Edge and authenticated offline/two-context browser acceptance.
- Run [#151](https://github.com/GrayMaxi/Hq-ci/actions/runs/51290443839), job `158440014507`, fetched exact PR #194 SHA `08ed2e895be6d46d9cace89e75ebd477f5e875db` and passed the same isolated local Supabase acceptance, including the new oversized-request HTTP 413 regression.
- These are disposable local runner environments only. They do not change hosted Supabase, Render, production, Hevy, programme/prescription or release state. The fixed targets intentionally skip unrelated publish/anatomy/Home HQ suites; skipped steps are not passes.
- Dad Bod PR #194 remains OPEN / DRAFT / UNMERGED. The candidate source has no merge/rebase/deployment authority. See Dad Bod HQ CP-103 for the consolidated evidence and remaining blockers.
