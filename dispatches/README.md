# Exact-head Dad Bod validation requests

The public Hq-ci workflow can validate the private Dad Bod HQ PR #194 without using private-repository Actions minutes. It supports owner-controlled manual `workflow_dispatch` for fixed targets and a narrowly scoped exact-head push request for three approved PR #194 integration suites.

## Request file format

Update `dispatches/dad-bod-validation.txt` on `main` with exactly these first three lines:

1. A supported target key.
2. The full 40-character SHA of the current Dad Bod PR #194 head.
3. A unique request/checkpoint identifier.

Supported push-triggered targets are deliberately limited to:
- `dad-bod-integration-candidate` — Node/static validators, owner adapter, disposable PostgreSQL migrations/concurrency, Deno Edge checks, static build and artifact privacy.
- `dad-bod-integration-pwa-local` — Chromium desktop/mobile PWA acceptance against the generated local static artifact.
- `dad-bod-integration-supabase-local` — disposable local Supabase Auth, REST/RLS, private Storage, Edge authorization and authenticated two-context browser acceptance. The browser app now routes through a same-origin `/supabase` path proxy whose upstream is restricted to the runner's loopback local API.

The workflow checks the fetched PR #194 head against line 2 and fails closed if the candidate moved. It parses the target before mapping it to a suite. Push-triggered requests outside the three approved PR #194 targets are rejected. The normal manual `workflow_dispatch` selector remains available for other fixed targets. The workflow definition, not this README, is authoritative for the current supported target list.

## Cost and data boundary

Hq-ci is a public repository and uses the standard `ubuntu-24.04` GitHub-hosted runner. Do not change this to a larger runner or use a private-repository runner. The private Dad Bod source is fetched using the existing read-only `PRIVATE_REPO_READ_TOKEN` secret; never put credentials, URLs with tokens, API keys, personal data or synthetic passwords in the request file.

The local Supabase suite must remain loopback-only and disposable. It must not link a hosted Supabase project or use a hosted URL/key. The PWA suite serves only the generated static artifact on loopback. These suites do not provide physical two-device HTTPS acceptance or production release approval.
