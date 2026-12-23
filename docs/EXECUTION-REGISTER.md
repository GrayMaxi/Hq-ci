# Execution register

**Checkpoint:** 2026-12-23  
**Repository:** `GrayMaxi/Hq-ci` (public automation-only repository)

## Current status

**Operational — Dad Bod PR #194 core/full suite passed in run #149 at exact source `ee383dd1060939fe5808bd5d2f74c310a806e6b0`; local Supabase/browser run #150 passed at the same source; latest local Supabase/browser run #151 passed at exact source/test SHA `08ed2e895be6d46d9cace89e75ebd477f5e875db`. The current request file `dispatches/dad-bod-validation.txt` targets `dad-bod-integration-supabase-local` at that exact `08ed2e8` SHA. The `21761f7` / run #148 request is historical, not current. Home HQ cloud-foundation run #147 failed and remains a separate unresolved workstream; it was not overwritten or retried in this Dad Bod task. No active run is in progress.**

The owner-created fine-grained read token is stored as the `PRIVATE_REPO_READ_TOKEN` Actions secret. It is never requested in chat or committed.

**Gate 9 workflow hazard:** the rejected CP-071 ephemeral HTTPS workflow remains technically manually dispatchable. CP-072/073/095 prohibit its use; no dispatch occurred. A hard-disable/removal of the manual trigger is a separate proposed change and is not included in this documentation-only audit.

## Completed

- Created the public helper repository; confirmed visibility, default branch (`main`), and owner admin access.
- Added the manual-only workflow and operating documentation.
- Confirmed GitHub recognises the workflow as active.
- Confirmed the workflow uses no third-party Actions, declares no GitHub token permissions, has no push/PR/schedule trigger, and accepts only fixed target choices: Dad Bod PR #166/#162/#164/#165 and Home HQ PR #9/#7/#10.
- The private read token is scoped to exactly `GrayMaxi/dad-bod-hq` and `GrayMaxi/home-hq`, with Contents: Read-only (Metadata read is automatic).
- Token is used only during the private source-fetch step and is removed before checkout and before validation scripts execute.
- Validation output is suppressed; public output exposes target, fetched commit SHA, and pass/fail only. No artifacts, caches, logs, source, or build output are uploaded.
- Dad Bod HQ and Home HQ source repositories remain private. No application source, PR, production service, database, or deployment was modified by this helper setup.
- The two PRs with successful runs were confirmed open/draft at the tested heads. Other targets remain validation-pending and their current mergeability is not inferred.

## Verified workflow runs

| Target | Private PR head tested | Run | Result | Scope |
|---|---|---|---|---|
| Dad Bod HQ | `4780b25b818ede2c6e8b24e011bb64bfb88543d3` | [#1](https://github.com/GrayMaxi/Hq-ci/actions/runs/48278937457) | **PASS** | Existing `scripts/ci/validate.sh`: Node checks, Deno checks/tests, PostgreSQL 17 migration replay |
| Home HQ | `4bb8b2a61db6644befe55751e2db6f4ff187f779` | [#2](https://github.com/GrayMaxi/Hq-ci/actions/runs/48279435850) | **PASS** | Existing `scripts/ci/validate-scaffold.sh` only |
| Dad Bod documentation | PR #162 latest head (see PR) | Not dispatched | **PENDING** | Same Dad Bod full suite; fixed `dad-bod-docs` target |
| Dad Bod security/migrations | PR #164 latest head `9e6d3abcdd0c3d06555775e5a09004db05d33c74` | Not dispatched | **PENDING** | Full Dad Bod suite; fixed `dad-bod-security` target |
| Dad Bod ingest validation | PR #165 latest head `948d4872bebde87cf5a983b6e99cf2eb9b285047` | Not dispatched | **PENDING** | Full Dad Bod suite; fixed `dad-bod-ingest` target |
| Dad Bod Journey levelling | PR #160 latest head (see PR) | Not dispatched | **PENDING** | Full Dad Bod suite; fixed `dad-bod-journey` target |
| Dad Bod privacy-safe publish | PR #161 latest head (see PR) | Not dispatched | **PENDING** | Full Dad Bod suite; fixed `dad-bod-publish` target |
| Home HQ earning transaction | PR #7 latest head (see PR) | Not dispatched | **PENDING** | Synthetic PostgreSQL 17 integration suite; fixed `home-hq-earning` target |
| Home HQ child access | PR #10 latest head (see PR) | Not dispatched | **PENDING** | Deno type checks/tests + synthetic PostgreSQL 17 child session suite; fixed `home-hq-child-access` target |

Run-level and job-level API responses were checked. The Dad Bod run completed successfully (run ID `48278937457`, job ID `148216012388`); the Home HQ run completed successfully (run ID `48279435850`, job ID `148217725500`). Job steps confirm the intended validation step passed and the other project's validation steps were skipped. Sanitised job output confirms the exact PR head SHA shown above was fetched and tested.

**Scope qualification:** Home HQ validation is a safe public deployment scaffold/privacy-boundary check. It is not a functional, authorisation, privacy, or security validation of the private family application. Do not describe it as a full app test or release approval.

## Current commits

- README initial: `c085681e1b627a5419dbe713ba8911b03aabbde0`
- Workflow initial: `6742edc50a9ca0b6d998487f01b31d981966500d`
- Workflow hardening: `4f14658d8bf4112825bce9037dd8b061e39325ea`
- README setup instructions: `457b30c458d4aed07ca5697e088f453443dac84b`
- Register and handover checkpoint: `6ca2f15f94a5f1647d30f3d2f6789532425619e8`
- Successful CI runs recorded in register: `ec11c70bdf691afdfc4423fa6a4107ddaf943737`
- Register Markdown formatting correction: `3f08ae5bbb9b5edd296fc38e1c1705a4cebaeef8`
- README operational status and run links: `d5ee59a4d8d4f23fedd9aaf38b01a747cbf6d042`
- Fixed Dad Bod docs target added: `0c531a6628ac7d082e2b217741cfbac4596e3f76`
- README target mapping update: `e5e404047192ff51f37d104b24e93ee0f6acc330`

## Additional fixed target — not yet run

- The workflow also exposes `dad-bod-docs`, fixed to Dad Bod HQ PR #162 (`837ee123e026855a76daa7de35a89119cf99f6de` at the time of this checkpoint). It runs the same full Dad Bod validation suite. PR #162 is open, draft, and mergeable. This lane was not among the two successful runs above and remains **awaiting validation**. No workflow-dispatch action is available through the connected GitHub tools, so it has not been triggered on the user's behalf.

## Remaining work / boundaries

- **Home HQ functional validation:** partial synthetic validation is now prepared for earning transactions (PR #7) and child PIN sessions (PR #10). These do not constitute end-to-end UI, Auth, privacy, or production validation. Child data endpoints are not implemented. Expand tests only against reviewed code and synthetic fixtures.
- **PR status integration:** GitHub API checks confirmed zero commit statuses on both tested private PR SHAs; no check/status has been written back. The successful results currently live in Hq-ci Actions. The existing read-only token cannot publish statuses, and it must not be broadened just for convenience.
- **Automation:** workflow remains manual-only. No schedule, automatic failover, automatic merge, or production promotion is configured.
- **Production:** no Render worker, Supabase access, production deployment, or repository merge was configured by this work.
- **Service limits:** public-repository hosted runner use avoids the private-repository included-minutes bottleneck for this workflow, but GitHub still applies service, concurrency, execution-time, API, and abuse controls.
- **Credential lifecycle:** the fine-grained token must be rotated/revoked at expiry or if the helper repository/default branch is compromised. Do not broaden its permissions.
- **Execution risk:** private validation code runs on a GitHub-hosted runner and could theoretically exfiltrate its own checked-out source over network egress. The read token is absent during tests and no other secrets are supplied. Manual dispatch and fixed PR targets reduce exposure but do not make arbitrary code execution risk-free.

## Next actions (assistant-owned where possible)

1. Preserve the current manual-only, fixed-target security boundary.
2. Continue the Home HQ Deno/PostgreSQL suites with safe synthetic fixtures; add child data endpoints only after their data projection/privacy rules are approved.
3. Consider PR status reporting only after designing a narrowly scoped, auditable write-back mechanism; do not add write permissions to the current read token.
4. Re-run the relevant target after changes to the workflow or its validation scripts and record exact run IDs and SHAs here.

## Handover

The CI workaround is **operational and proven** for Dad Bod PR #166 and Home HQ PR #9. Five additional fixed targets (#162, #164, #165, #7 and #10) are prepared and awaiting manual dispatch/result verification. The user does not need to repeat token setup. Continue from the remaining-work list above. Do not provision paid infrastructure, alter app data, merge PRs, or weaken the private-source boundary without the required separate approval.


## 7. Expanded fixed-target validation lanes (9 December 2026)

- Extended the manual-only workflow with two fixed Dad Bod targets: `dad-bod-security` → PR #164 and `dad-bod-ingest` → PR #165. Both use the existing full Dad Bod validation suite and the same read-only private-source fetch boundary. No arbitrary repository/ref/command inputs, new credentials, triggers or permissions were added.
- Workflow commit: `01a98750414e91d095598c52bb32699444371e94`; file blob readback: `24b295d60fae7787252dec162281f43b6ff8ac80`.
- README updated to list both targets. These lanes are **not yet dispatched** because the connected GitHub action surface does not expose workflow_dispatch. User can manually select either target in the Hq-ci Actions UI. Do not report either PR as validated until a run completes successfully against the current head SHA.
- No source PR was merged, no production service/database changed, and no additional token scope or secret was introduced.


## 10 December 2026 — Home HQ earning transaction test lane

- Added fixed manual target `home-hq-earning` → Home HQ PR #7. The target fetches only PR #7's head and runs `scripts/ci/validate-earning-transaction.sh` against the workflow's disposable PostgreSQL 17 service.
- The synthetic test harness builds a minimal Supabase-compatible schema and synthetic two-household/two-parent fixture. It applies the draft SQL only to the ephemeral CI database and tests basic award/idempotency, Sunday and week-boundary rules, inactive/unpaid task rejection, cross-household parent denial, unauthenticated denial, closed periods, composite period/completion ownership, rollback on event-write failure, and two-session concurrent approvals at the 500-cent cap.
- No live Supabase credentials or connection string are supplied to the workflow. The only secret remains the fine-grained read-only source-fetch token; it is removed before the validation script executes.
- Workflow commit: `3b32c0e0a914cdae71799908c874cad22b7f7143`; workflow blob readback: `86462c505e0e633d7ce5177b14c7f67ea73198ba`.
- Home HQ test harness latest commit: `3d840662ff8565f622b74abe847eaaa461ff87b7`; blob: `03704605907ff4365b2bb1e26c0d856b637dfdd8`.
- README and this register are documentation only. The target has not yet been manually dispatched. Do not claim the SQL draft passed runtime validation until a successful run completes against the exact current PR #7 head.


### Workflow follow-up — Home HQ PostgreSQL client setup

- Added a dedicated preparation step that installs `postgresql-client` for the Home HQ earning and child-access targets, without installing Node/Deno or changing the Dad Bod path.
- Latest workflow commit: `84fc352e6bd6730b8f3bd80e231c4fd4c0cfd809`; workflow blob: `8364665fcb331d7388e95cd1a923df4acf98a65d`.
- All targets remain manual-only. The five pending targets are not validated until manually dispatched and a successful run is verified against the exact PR head.


## 10 December 2026 — Home HQ child access validation lane

- Added fixed manual target `home-hq-child-access` → Home HQ PR #10.
- The target installs PostgreSQL client and Deno, type-checks the three Edge Functions, runs Deno child token/PIN tests, and executes `scripts/ci/validate-child-access.sh` against the disposable PostgreSQL 17 service.
- It fetches only PR #10's fixed head. The read-only source-fetch token is removed before validation; no live Supabase URL/key, signing secret, PIN or family data is supplied to the test process.
- Workflow commit `dd82459ca17c9b73a22ea2a2b9fc6ac826de80e1`; workflow blob `2a3cb662ff203d2286e5e6f924fe40a494a50e12`.
- Target is prepared but not manually dispatched. No runtime pass is claimed.


### Current register pointer — 10 December 2026

- Latest workflow commit: `dd82459ca17c9b73a22ea2a2b9fc6ac826de80e1`.
- Latest README commit: `0cf3d9823d27aa7f7876263b352d3c456da72606`.
- Latest execution-register commit: `f9f56b51199e6539987b39c132f043e219e0d5a6`.
- The Home HQ child access target is manual-only and not yet run. It is source-only and uses synthetic fixtures; no live Supabase secrets or data are passed to the validation step.


### Child access target update — 10 December 2026

- Expanded the Deno test step to run both `child-session.test.ts` and `child-access-http.test.ts`, including tests for new Supabase secret-key apikey-only handling, legacy service-role compatibility, and publishable API-key checks.
- Latest workflow commit: `b6f0ce23685e3224f40ea90216f8601c99173a87`; workflow blob `8095ce5d793e1e14026cd04e9dad11f56b00544a`.
- The fixed `home-hq-child-access` target remains manual-only and not yet dispatched.


### Latest Hq-ci documentation pointers — 10 December 2026

- Latest workflow commit: `b6f0ce23685e3224f40ea90216f8601c99173a87`.
- Latest README commit: `0b9676e26488c56a5c5bc1cd6e66d523ab39ae05`.
- Latest execution-register commit before this pointer: `922de9c9cce50bb00a5f6516d813c6891e8eb779`.
- All five pending targets (#162, #164, #165, #7, #10) remain manual-only and not dispatched. Two earlier targets (#166 and #9) are the only successful runs.


### Child session logout validation — 10 December 2026

- Added `child-session-logout` to the Home HQ child access target's Deno type-check list. The synthetic PostgreSQL suite now tests immediate session revocation independently of PIN rotation and household-wide PIN revocation.
- Latest workflow commit: `838ceac07fa1bdeb791879bbb16f0db548fbd2d1`; workflow blob `edc22b6dbbb676aa2e7c30ae0af9bee3306cf50d`.
- Latest README commit: `89250061e9c1c5d13a6571b50c4b76b60fe437d8`.
- Target remains manual-only and not dispatched.


### Latest Hq-ci source pointers — 10 December 2026

- Workflow commit: `838ceac07fa1bdeb791879bbb16f0db548fbd2d1`.
- README commit: `89250061e9c1c5d13a6571b50c4b76b60fe437d8`.
- Execution register current predecessor: `12899221d0f72e8d94d8be51d7ac610ac41199f8`.
- Home HQ PR #10 child access suite now includes logout type-check and SQL test coverage. Still pending manual dispatch.


### Shell syntax gate — 10 December 2026

- Both Home HQ database integration targets now run `bash -n` against their validation scripts before executing them, catching shell parse errors without touching the database.
- Latest workflow commit: `96a78f19ad7850363699d70dacb0d6fa98b4cbc3`; workflow blob `851b83078a29d7e0fb2f7d5acffc0aca659d321f`.
- All five pending targets remain manual-only and unrun.


### All shell validation lanes syntax-checked — 10 December 2026

- Added `bash -n` before every shell validation script: Dad Bod full suite, Home HQ scaffold, Home HQ earning integration, and Home HQ child-access integration.
- Latest workflow commit: `0d9473651189db7c6ce68c8c3de5c02906340353`; workflow blob `aad7f7b76b6157336e89b19c852aa1cdd8e09d12`.
- This adds a syntax gate only; no CI target has been dispatched and no script has been runtime-tested.


### Documentation pointer update — 10 December 2026

- Latest README commit: `64322f4c7758c864888853834af6c942b7388c8c`.
- Latest execution-register commit before this pointer: `0a57071f82ce4acba153d030a9556315c533fdc9`.
- Latest workflow commit remains `0d9473651189db7c6ce68c8c3de5c02906340353`.


### Deno lint gate — 10 December 2026

- Added `deno lint` for all child access shared helpers and four Edge Functions before Deno tests and PostgreSQL integration.
- Latest workflow commit `3030b9bbf532e9688ab1a340db3e82d6a37d141b`; workflow blob `0d1ea608423261257a3fdfca79e1029875be590d`.
- Target remains manual-only and unrun.


### Latest documentation pointer — 10 December 2026

- Latest README commit: `fb5540ac929c758c5da3d05fc4172fb885945b5d`.
- Latest execution-register predecessor: `62dffb43cf7bd12289506240d31e60f0b99587bd`.
- Latest workflow commit remains `3030b9bbf532e9688ab1a340db3e82d6a37d141b`.


### Runner setup deduplicated — 10 December 2026

- Child access target now reuses the shared PostgreSQL-client preparation step and installs only Deno in its dedicated runtime step; removes duplicate package-manager work.
- Latest workflow commit `ceecfb92fa6f39941aeb000dac81c3aba322f0c3`; workflow blob `0538d4944952aa1794c1bc453c2a8e136ba80378`.
- Validation targets remain manual-only and unrun.


### Additional Dad Bod feature targets — 10 December 2026

- Added fixed `dad-bod-journey` → PR #160 and `dad-bod-publish` → PR #161. Both run the full Dad Bod validation suite against the exact PR head using the existing isolated PostgreSQL 17 service and `bash -n` preflight.
- Workflow commit `65b04432a5002bee52fb058f010d8629ae7ed0b8`; workflow blob `a8c696455258d4e1a7b408f0d48f4d1176f7fe18`.
- Both targets are manual-only and not yet dispatched.


## 10 December 2026 — consolidated pending target and source-head readback

The helper workflow currently has nine fixed manual targets:

| Target | Fixed PR | Current head | Status |
|---|---:|---|---|
| `dad-bod-hq` | Dad Bod #166 | Previously validated head | **PASS** — run `48278937457` |
| `dad-bod-docs` | Dad Bod #162 | `90a3fbc63768e774b7e78e4dc73d46963bd29a8c` | **PENDING** — latest PR run failed before steps |
| `dad-bod-security` | Dad Bod #164 | `9e6d3abcdd0c3d06555775e5a09004db05d33c74` | **PENDING** — stacked on #163; no PR run |
| `dad-bod-ingest` | Dad Bod #165 | `b2a587b35f0ca1cf4999bbacfb315ccfd194579d` | **PENDING** — latest PR run failed before steps |
| `dad-bod-journey` | Dad Bod #160 | `fbee4c69c81bc0f01ddc7ca3709351dca96d0b64` | **PENDING** — latest PR run failed before steps |
| `dad-bod-publish` | Dad Bod #161 | `a67c0002f78dc099c35756f06a2a7657e1e41953` | **PENDING** — latest PR run failed before steps |
| `home-hq` | Home HQ #9 | `4bb8b2a61db6644befe55751e2db6f4ff187f779` | **PASS** — run `48279435850` (scaffold only) |
| `home-hq-earning` | Home HQ #7 | `3677a6306118eed4a71a2dedc99750155bb69cb1` | **PENDING** — no run |
| `home-hq-child-access` | Home HQ #10 | `f26d30422dc2c03b6edb5eed1e2f4efabb0f399d` | **PENDING** — no run |

- Dad Bod PR #162/#163/#165 latest hosted runs have completed failed jobs with `steps=null`; no tests executed. PR #160/#161 show the same pre-step failure pattern. PR #164 is stacked on #163 and has no `pull_request` run.
- Home HQ #7 and #10 have no PR-triggered hosted runs because they are stacked on the preview integration branch; use the fixed Hq-ci manual targets.
- No manual dispatch was performed. The connected GitHub action interface does not expose `workflow_dispatch`; user action is required to start the manual targets.
- Latest Hq-ci workflow commit `a8c696455258d4e1a7b408f0d48f4d1176f7fe18`; README blob/commit pointer `108f2963fabcceb2e4ebddf6e4186607c3b31f40`; current register before this update `1c33ce3ef647a1cdc9f08b2dcceabe76860cb0a8`.
- All draft PRs remain unmerged and no deployment/live schema change has been performed by these targets.


- Home HQ PR #10 source follow-up: child-session lifecycle invalidation triggers, active parent/guardian membership gates and expanded synthetic tests were committed. Latest PR #10 head `f26d30422dc2c03b6edb5eed1e2f4efabb0f399d`; SQL blob `6342cdacda292a5a0bf47c9adda80b0dcff42ddb`; harness blob `df793c9bdd0f52a9b5d97a196f68aec37c407643`. The `home-hq-child-access` target remains manual and unrun.


## 10 December 2026 — Home HQ Doop prerequisite target

- Added the fixed `home-hq-doop-prereq` target for Home HQ PR #12, stacked on the approved no-fines / Theo branch. It fetches only PR #12's head from the private repository using the existing read-only token, then runs `npm test` and `npm run check` on the isolated hosted runner.
- The target is fixed to PR #12; no arbitrary repository/ref/command input was added. The workflow remains manual-only, with no new trigger, no deploy, no write access to private repositories, no Supabase/Render access and no logs/artifacts retained.
- Updated the README target inventory and validation scope. Fixed target count is now eleven (six Dad Bod, five Home HQ).
- Current Hq-ci branch commits: workflow `95392d8f7e8ee2f4541a0232f6ac9fcb628f0f2e`; README `bd56d34ec48f2b137b589f2b825dcd64ce1d3454`.
- This target is prepared but not dispatched. PR #12's two relevant Node test files passed 11/11 across the two relevant Node test files in an isolated local copy, but hosted validation remains pending. It does not validate the future Supabase transactional prerequisite gate.


## 23 December 2026 — Gate 9 owner decision supersession (CP-072)
- **CP-071 ephemeral HTTPS / 12-minute Cloudflare Quick Tunnel method: REJECTED / SUPERSEDED / DO NOT DISPATCH.** CP-071 is historical implementation evidence only. Its workflow may remain technically present, but must not be recommended, dispatched or used as Gate 9.
- Historical CP-072 wording (superseded by CP-073): owner-and-daughter multi-day acceptance. Current owner decision: independent technical pre-launch is adult-only and does not require physical-device/two-phone acceptance; adult owner acceptance occurs in controlled private-beta/launch phase; junior accounts and the daughter's real acceptance remain post-launch. Public release approval remains separate and owner-controlled.
- Do not use the public signed-out-only preview for personal credentials/data. No third Supabase project, paid service, production/hosted mutation or credentials in chat. If a compliant environment cannot be prepared within existing boundaries, record the exact blocker; do not fall back to CP-071.
- Gate 9 remains PARTIAL until the agreed private-beta acceptance is completed and evidenced. No Gate 9 pass, production change or release approval is claimed.
- Governance cause: implementation/workflow availability was incorrectly treated as current approval despite a later explicit owner rejection. Apply CP-072 and Dad Bod HQ CP-095 decision precedence to all Hq-ci tasks. Search negative decisions/deferred scope; workflow existence is not approval; preserve history and mark superseded instructions; read back records before closeout.
- [CP-072 decision supersession](CP-072-GATE9-OWNER-DECISION-SUPERSESSION-2026-12-23.md) · [CP-071 historical workflow](CP-071-GATE9-EPHEMERAL-HTTPS-HARNESS-2026-12-22.md).


## CP-073 supersession — 23 December 2026
The earlier owner-and-daughter acceptance wording in this file is superseded only as to daughter participation and physical-device timing. Current owner direction: complete independent technical pre-launch without daughter/junior accounts or two-phone testing; first controlled private-beta/launch acceptance is adult-owner-only; physical-device/two-phone testing occurs in that launch phase; guardian-linked junior accounts and the daughter's real acceptance remain post-launch. Preserve the junior product requirement, do not create a child account or falsify age under current provider policy, and do not dispatch CP-071. Public release remains separately owner-approved. See Dad Bod HQ [CP-097](https://github.com/GrayMaxi/dad-bod-hq/blob/integration/privacy-hevy-static-2026-12-16/docs/CP-097-TIMESTAMPED-REQUEST-REGISTER-AUDIT-AND-LAUNCH-PHASE-RECONCILIATION-2026-12-23.md) and Hq-ci [CP-073](CP-073-GATE9-ADULT-ONLY-LAUNCH-PHASE-ACCEPTANCE-2026-12-23.md).


## CP-073 — 23 December 2026 — acceptance phase correction
- The earlier CP-072 owner-and-daughter acceptance wording is superseded as to daughter participation and device-test timing.
- Independent technical pre-launch is adult-only; no daughter/junior account or physical two-phone acceptance is required before pre-launch closeout.
- Adult owner authenticated acceptance and physical-device testing occur in controlled private-beta/launch phase. Guardian-linked junior accounts and daughter's real acceptance remain post-launch.
- CP-071's 12-minute tunnel remains REJECTED / DO NOT DISPATCH. Do not use the workflow as an active Gate 9 method.
- Detailed decision: [CP-073](CP-073-GATE9-ADULT-ONLY-LAUNCH-PHASE-ACCEPTANCE-2026-12-23.md); canonical request audit: [Dad Bod HQ CP-097](https://github.com/GrayMaxi/dad-bod-hq/blob/integration/privacy-hevy-static-2026-12-16/docs/CP-097-TIMESTAMPED-REQUEST-REGISTER-AUDIT-AND-LAUNCH-PHASE-RECONCILIATION-2026-12-23.md).

## 23 December 2026 — Dad Bod PR #194 exact-current-head full-suite PASS

- Owner-directed continuation TFI-20261223-013; Dad Bod HQ CP-102 / Execution Checkpoint 074.
- Updated dispatches/dad-bod-validation.txt to fixed target dad-bod-integration-candidate, PR #194, SHA 21761f7d6366511984eea9c0ed494c9f3d44367d. The prior Home HQ request had completed as run #147 (FAIL); its run remains intact and no active job was interrupted.
- Hq-ci push commit: 6bba80e48592e4c07c9568d15037ed24ad9d17f9.
- Run [#148](https://github.com/GrayMaxi/Hq-ci/actions/runs/51282395956) / job 158413005844: SUCCESS. Job log explicitly states it fetched PR #194 at exact SHA 21761f7d6366511984eea9c0ed494c9f3d44367d.
- PASS: all Dad Bod Node syntax checks and regression scripts (including bench/chart integrity, Hevy export/mapping, CORS boundary, onboarding, PWA offline and Supabase proxy contracts); disposable PostgreSQL 17 migration/concurrency suite; Deno Edge Function type checks and unit tests; static site allowlist build; generated-artifact privacy regression.
- Local Supabase runtime/browser acceptance and separate PWA Chromium acceptance were SKIPPED in this target. Previous #141/#143 evidence remains applicable to unchanged app runtime; the exact-head Render preview build also passed its local-Supabase contract, offline/account-isolation checks and 15-asset artifact allowlist.
- The run did not connect to live Supabase/Render, change private source, publish a GitHub status, merge or deploy. Standard ubuntu-24.04 runner in the public Hq-ci repository; no paid runner or paid service used.
- Current request file remains the last exact-head request; no active job is queued/running. The separate Home HQ #147 failure is preserved and not addressed by this Dad Bod task.


## 23 December 2026 — CP-103 continuation: bounded mapping endpoint and exact-head acceptance

- Continued the existing Dad Bod HQ request TFI-20261223-017; no new TFI event was created because the user's short continuation prompt duplicates that active request.
- Source hardening: PR #194's `manage-hevy-routine-mappings` endpoint now reads JSON through the shared 16 KiB bounded parser. `BoundedJsonError.code === "too_large"` returns HTTP 413; invalid JSON/object requests return HTTP 400. The request-contract test asserts the bounded parser is used.
- Added a disposable local integration regression in `scripts/test-supabase-local.mjs`: a 17 KiB authenticated request must receive HTTP 413.
- Run #149 / job `158436294665` PASS at exact PR #194 SHA `ee383dd1060939fe5808bd5d2f74c310a806e6b0`: Node/static validators and regressions, PostgreSQL 17 migration/concurrency, Deno Edge type/unit tests, static artifact privacy.
- Run #150 / job `158437976342` PASS at exact SHA `ee383dd1060939fe5808bd5d2f74c310a806e6b0`: disposable local Supabase Auth/RLS/Storage/Edge and authenticated offline/two-context browser acceptance.
- Run #151 / job `158440014507` PASS at exact SHA `08ed2e895be6d46d9cace89e75ebd477f5e875db`: same isolated local Supabase suite, including the 17 KiB / HTTP 413 request-boundary assertion. Logs confirm exact SHA fetch and final suite PASS.
- Hq-ci push-triggered request route remains restricted to approved exact-SHA target keys and public standard runners. No paid runner or service used. Local stacks and synthetic identities were disposed on the runner.
- Hq-ci workflow run #149's first dispatch correlation string resembled an existing TFI-014 and was not a valid new TFI event; it is superseded by the later non-TFI CP-102 correlation labels in the dispatch file. Canonical continuation remains TFI-017. No index ID was allocated or reused.
- The three runs are scoped evidence only: run #149's local-Supabase/PWA/browser/rollback/anatomy/Home HQ stages were skipped; run #150/#151 local target skipped the unrelated full suite and other conditional targets. Do not claim any skipped stage passed.
- Dad Bod PR #194 remains OPEN / DRAFT / UNMERGED; no merge, rebase, retarget, production/hosted change, Hevy/prescription write, paid action or public release occurred. See Dad Bod HQ [CP-103](https://github.com/GrayMaxi/dad-bod-hq/blob/integration/privacy-hevy-static-2026-12-16/docs/CP-103-BOUNDED-HEVY-MAPPING-AND-EXACT-HEAD-ACCEPTANCE-2026-12-23.md).


### Audit continuation — 23 December 2026, 21:55 Perth

Linked to Fitness Umbrella TFI-019; no new CP/REQ identifier allocated. Confirmed run #147's exact Home HQ PR #31 head and test-harness direct-table permission failure; confirmed Dad Bod Hq-ci #151 remains valid for unchanged source/test SHA 08ed2e895be6d46d9cace89e75ebd477f5e875db. CP-073 remains controlling and CP-071 remains rejected/manual-dispatch-only. No workflow was dispatched or code changed.