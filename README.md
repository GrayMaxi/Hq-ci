# HQ CI — private-project validation runner

This repository contains **automation only**. The Dad Bod HQ and Home HQ source repositories remain private.

## Current operating model

- Runs only when the repository owner manually dispatches the workflow.
- Validates only the two already-approved open pull requests:
  - Dad Bod HQ PR #166
  - Home HQ PR #9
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

## One remaining setup step

Create a **fine-grained personal access token** from GitHub → your profile picture → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Set a sensible expiry (for example, 90 days), choose **GrayMaxi** as the resource owner, and restrict repository access to exactly:

- `GrayMaxi/dad-bod-hq`
- `GrayMaxi/home-hq`

Grant **Contents: Read-only** (Metadata read access is automatic). No write, Actions, Administration, Pull requests, Supabase, or Render permissions are required.

Then add it to this repository as an Actions secret: open this repository → Settings → Secrets and variables → Actions → New repository secret. Use the name:

`PRIVATE_REPO_READ_TOKEN`

Do not paste the token into chat, a file, a workflow input, or a commit. Do not use a classic PAT.

Once the secret is configured, open **Actions → Private HQ PR validation → Run workflow** and select one target. The workflow is manual-only by design.

## Validation scope

- Dad Bod HQ: runs the existing `scripts/ci/validate.sh` shared full suite, including Node checks, Deno checks/tests, and PostgreSQL 17 migration replay.
- Home HQ: runs the existing `scripts/ci/validate-scaffold.sh` only. This is the reviewed public deployment scaffold/privacy boundary, **not** a functional or security validation of the private family application.

A failed validation is reported as failed without exposing raw test output in public logs. Detailed failure diagnosis must be performed in a trusted private environment; do not weaken log suppression to expose private source or data.

## Safety constraints

- Keep this repository's default branch owner-controlled.
- Do not add `pull_request`, `pull_request_target`, or push-triggered workflows that can access the private token.
- Do not add untrusted inputs that select arbitrary repositories, refs, commands, or scripts.
- Never add source files, private logs, test fixtures, application data, credentials, or build artifacts here.
- Keep the token read-only and limited to the two repositories above.
- Revoke the token if this repository or its default-branch workflow is compromised.
