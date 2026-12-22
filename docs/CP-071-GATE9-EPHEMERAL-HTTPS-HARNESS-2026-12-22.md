> **SUPERSEDED — REJECTED AS THE ACTIVE GATE 9 METHOD (23 December 2026). DO NOT DISPATCH.** The owner rejected the 12-minute ephemeral tunnel approach on 22 December and approved a stable, multi-day private beta with genuine owner-and-daughter logins. This document is retained as historical implementation evidence only. Follow [CP-072 owner decision supersession](CP-072-GATE9-OWNER-DECISION-SUPERSESSION-2026-12-23.md); workflow existence/merge status does not confer approval.

# CP-071 — 22 December 2026 — Gate 9 ephemeral HTTPS harness implementation

## Status

**IMPLEMENTED / MERGED TO MAIN / FIRST HOSTED RUN FAILED / PATH FIX COMMITTED / RETEST PENDING.** The owner confirmed that the GATE9_ALLOWED_EMAIL Actions secret is configured in GrayMaxi/Hq-ci. The secret value is not read, copied, printed or committed.

## Source and prior evidence

- Dad Bod HQ PR #194 current source head at implementation: 5425b987f8557596e2ba5d71d4d00d758060c830.
- Hq-ci Run #75 passed origin-locked proxy functional tests and isolated local Supabase Auth/RLS/Storage/Edge plus authenticated synthetic browser acceptance at exact source da99ade1c73c2e026d4c5434b29eeb967672669e.
- Live compare from Run #75's tested SHA to current PR #194 head: 23 commits ahead / 0 behind; every changed path is documentation-only. Tested app, test, migration and workflow source is unchanged.
- This is a separate final Gate 9 HTTPS/physical-device stage. It does not repeat or replace the signed-out Android PWA shell test or Run #75 synthetic local-browser test.

## Implemented workflow design

- New manual-only workflow: .github/workflows/gate9-ephemeral-https.yml.
- Fixed source: private Dad Bod HQ PR #194; no user-selectable repository, branch, ref, script or command.
- Requires existing read-only PRIVATE_REPO_READ_TOKEN plus owner-only GATE9_ALLOWED_EMAIL Actions secret.
- Uses a standard GitHub-hosted Ubuntu runner and disposable local Supabase only.
- Re-runs local proxy functional tests and local Supabase Auth/RLS/Storage/Edge checks before exposing any endpoint.
- Builds the approved static artifact and serves it through the existing origin-locked /supabase proxy. Proxy upstream is validated as loopback HTTP only.
- Seeds only two synthetic, confirmed local Auth identities: gate9-alpha@example.test and gate9-bravo@example.test.
- Public app configuration receives only the local anon/publishable key. The service-role key is used for local seeding, then removed from the server process environment; it is never written into the app bundle.
- Creates two distinct Cloudflare Quick Tunnels: app/API on loopback port 4173 and Mailpit UI on loopback port 54324. Both require Cloudflare's email one-time-PIN gate for the address in the private secret.
- Pins cloudflared 2026.9.3 and verifies the official Linux amd64 release binary SHA-256 before execution.
- The allow-list secret is copied to a non-exported shell variable and removed from the environment before local test processes start; only the cloudflared launch receives it as the required CLI flag. Publishes only the two gated URLs, exact tested SHA and synthetic account aliases in the workflow run summary. No email, Cloudflare PIN, Supabase OTP, token, API key or secret value is logged.
- Keeps endpoints available for 12 minutes, then stops both tunnels, app/proxy, Edge runtime and disposable Supabase stack. An unconditional cleanup step also runs after failure/cancellation.

## First hosted attempt and corrective change

- Run #1 was a genuine manual `workflow_dispatch`, confirming the owner successfully started the intended workflow and the `GATE9_ALLOWED_EMAIL` secret was present (the value remains private).
- Failure cause from the hosted job log: `MODULE_NOT_FOUND` for `/home/runner/work/_temp/gate9-dad-bod-source/scripts/gate9-ephemeral-https.mjs`. The harness scripts were checked/invoked relative to the private Dad Bod checkout instead of the Hq-ci workspace checkout.
- Corrective commit `aea6e6f2157c285c17ad1c0ce902322553b7d9b0` changes workflow references to `${GITHUB_WORKSPACE}/scripts/...`; the app helper receives `WORK_DIR` pointing at the fixed Dad Bod source checkout. Static read-back confirms fixed PR #194, manual-only trigger and `contents: read` permissions remain intact.
- The connected GitHub tools provide run inspection and rerun but no `workflow_dispatch` action. Rerunning Run #1 would reuse its original workflow revision, so a new manual dispatch is needed to test the fix.

## Validation performed for this implementation

- node --check passed for scripts/gate9-ephemeral-https.mjs.
- bash -n passed for every shell run block in the new workflow.
- YAML parsing succeeded; workflow has only workflow_dispatch and contents: read permissions.
- A committed fake-API regression test (scripts/test-gate9-ephemeral-https.mjs) verifies two synthetic account seed requests, app configuration with anon key only, successful same-origin proxy forwarding, and rejection of non-allowlisted API roots, symlinks, encoded traversal and static write methods. The workflow runs this test before starting Supabase. No external tunnel or hosted service is contacted by this test.
- The harness PR #27 was squash-merged to `main` on 22 December 2026 as commit `986f732383029c94c41fa2a69983e84ae2ecf9ae`. The owner successfully manually dispatched run [#1](https://github.com/GrayMaxi/Hq-ci/actions/runs/51053996384). The runner fetched Dad Bod PR #194 at `5425b987f8557596e2ba5d71d4d00d758060c830` and verified the pinned cloudflared binary. The hosted run then failed before local Supabase startup because it attempted to load Gate 9 helper scripts from the Dad Bod checkout, although those helpers live in Hq-ci. Cleanup completed and no tunnel URLs were created. Corrected script paths were committed to `main` as `aea6e6f2157c285c17ad1c0ce902322553b7d9b0`; the workflow now runs harness scripts from `${GITHUB_WORKSPACE}` while retaining the Dad Bod checkout as `WORK_DIR`. A fresh manual dispatch is required to test this correction. Runner/local Supabase checks, Cloudflare gate, app OTP delivery to Mailpit and physical two-device acceptance remain pending.

## Owner execution sequence — workflow is now merged

1. Open Actions → Gate 9 ephemeral HTTPS two-device acceptance → Run workflow on main again, to test corrective commit `aea6e6f`. (A new manual dispatch is required; rerunning Run #1 would use the old workflow revision.)
2. Wait for the run summary. It contains the app URL, Mailpit URL, exact Dad Bod source SHA and two synthetic account aliases.
3. On each of two physical devices, complete the Cloudflare email-PIN gate for both endpoints. This Cloudflare PIN is separate from the app's six-digit Supabase OTP.
4. Use Alpha on Device A and Bravo on Device B. Retrieve the corresponding app OTP from the gated Mailpit UI and complete sign-in.
5. Follow the existing GATE9-EPHEMERAL-HTTPS-TWO-DEVICE-ACCEPTANCE-RUNBOOK.md for account isolation, reload, sign-out/sign-in, offline/reconnect and backup ownership checks.
6. Record only redacted observations and device/browser versions. Do not capture emails, PINs, OTPs, keys or tokens.
7. Confirm automatic cleanup in the workflow log. Remove GATE9_ALLOWED_EMAIL after acceptance.

## Boundaries and release status

- No Dad Bod application source, personal programme/prescription, Hevy records, hosted Supabase project, Render service, production deployment, Home HQ or Universal Kit changed.
- No third Supabase project, paid service, persistent tunnel, Cloudflare account/domain or public unauthenticated endpoint is introduced.
- Gate 9 remains **PARTIAL** until the owner completes and records the physical two-device authenticated test.
- Gate 10 remains **NOT APPROVED / BLOCKED**. This harness does not authorise merge, deployment, production cutover, hosted Auth changes or release.

## References

- [Cloudflare Quick Tunnels and email access gate](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/)
- [cloudflared 2026.9.3 official release](https://github.com/cloudflare/cloudflared/releases/tag/2026.9.3)
- [Dad Bod PR #194](https://github.com/GrayMaxi/dad-bod-hq/pull/194)
- [Hq-ci Run #75](https://github.com/GrayMaxi/Hq-ci/actions/runs/51039585658)
