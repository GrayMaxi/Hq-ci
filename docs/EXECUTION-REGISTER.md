# Execution register

**Checkpoint:** 2026-12-09  
**Repository:** `GrayMaxi/Hq-ci` (public automation-only repository)

## Completed

- Created the empty public helper repository. Confirmed its visibility, default branch (`main`), and owner admin access.
- Added `README.md` documenting the private-source boundary, manual-only operating model, least-privilege credential requirement, validation scope, and setup instructions.
- Added `.github/workflows/private-pr-validation.yml`.
- Confirmed GitHub recognises the workflow and reports it as **active**.
- Read the workflow and README back from GitHub after committing.
- The workflow uses no third-party Actions. It declares no GitHub token permissions, has no push/PR/schedule trigger, and accepts only a fixed target choice.
- The private read token is used only to fetch the selected PR ref. It is removed from the environment before checkout and before any validation script runs.
- Validation output is suppressed; only target, commit SHA, and pass/fail are emitted. No artifacts, caches, logs, source, or build output are uploaded.
- Dad Bod and Home HQ source repositories remain private and unchanged by this helper setup.

## Current commits

- README initial: `c085681e1b627a5419dbe713ba8911b03aabbde0`
- Workflow initial: `6742edc50a9ca0b6d998487f01b31d981966500d`
- Workflow hardening: `4f14658d8bf4112825bce9037dd8b061e39325ea`
- README setup instructions: `457b30c458d4aed07ca5697e088f453443dac84b`

## Validation scope

| Target | Fixed source | Validation performed by workflow |
|---|---|---|
| Dad Bod HQ | PR #166 | Existing `scripts/ci/validate.sh`: Node checks, Deno checks/tests, PostgreSQL 17 migration replay |
| Home HQ | PR #9 | Existing `scripts/ci/validate-scaffold.sh` only; not the private family application's functional/security validation |

Latest observed PR heads at this checkpoint:
- Dad Bod HQ PR #166: `4780b25b818ede2c6e8b24e011bb64bfb88543d3`
- Home HQ PR #9: `4bb8b2a61db6644befe55751e2db6f4ff187f779`

Both PRs remain open, draft, and mergeable. Neither was modified or merged by this work.

## Awaiting owner action

1. Create a fine-grained personal access token restricted to exactly `GrayMaxi/dad-bod-hq` and `GrayMaxi/home-hq`.
2. Grant only **Contents: Read-only** (Metadata read is automatic).
3. Set a sensible expiry; do not use a classic PAT.
4. Add the token to `GrayMaxi/Hq-ci` as Actions secret `PRIVATE_REPO_READ_TOKEN`.
5. Manually dispatch **Actions → Private HQ PR validation** for one target.
6. Inspect the run result. A successful GitHub workflow registration is not proof that the private fetch or tests have passed.

## Not completed / not claimed

- No workflow run has been executed; the required secret does not yet exist.
- Private source fetch, token scope, Node/Deno runtime setup, PostgreSQL migration replay, and both validation paths remain unverified on this runner.
- No status/check has been written back to either private PR.
- No schedule, automatic failover, production deployment, Render worker, Supabase access, or repository merge has been configured.
- Public runner use removes the private-repository included-minutes bottleneck for standard hosted runners, but GitHub still applies service limits and controls.
- Running private validation code on a GitHub-hosted runner entails trusting the checked-out code not to exfiltrate its own source over network egress. The token is absent during test execution; no other secrets are provided. Manual dispatch and fixed PR targets reduce exposure but do not make arbitrary code execution risk-free.

## Handover

The next and only required owner action is the fine-grained read-only token and repository secret. Do not create Render services, broaden token permissions, expose either private repository, or change the existing PRs merely to enable this lane. After the first run, inspect the result and harden/fix only what evidence requires.
