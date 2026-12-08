Last verified: 2026-12-08

# Connected AI controls — implementation checkpoint

Branch `feat/connected-ai`, worktree `/home/g/dev/chatkit-wt/connected-ai`.
Heidi is the active application; this package is its cross-product prerequisite.
The wider queue is in Loki's same-named handoff on `feat/connected-ai`.

## Scope, implemented but not published

- `ConnectedProviders`: provenance, explicit access review, loading/error/empty
  states, dashboard entry. Discovery never enables use.
- `AiUsageDashboard`: remaining app allowance, per-app/provider/model usage,
  reserved/unknown charges, limits, manage/revoke actions. Values come from
  authenticated host adapters. Fixture balances are labeled demonstration data.
- Reconcile source with published 0.50.0 before proposing 0.51.0: preserve
  model options store/hook, free picker/plan offer, thread insertion and expand.
  No application should be upgraded to a release rebuilt from the older main
  without these already-published APIs.
- Full stylesheet owns settings styles; embedded chat sheet remains within its
  compressed budget. Composer mode/input minimum height is 44px.
- Future tarballs include TypeScript source. The 0.50.0 tarball omitted it and
  its sourcemaps omitted sourcesContent; npm metadata had no gitHead. The
  published runtime/declarations were the recovery reference, not old main.

## Checks and artifacts

Full gate passed format, lint, typecheck, build and 281 unit tests. Browser
fixtures exposed three timing assumptions: short voice duration, guessed
scroll anchor location, and a 150ms thinking phase. The revised checks control
elapsed time only for the short boundary, compare the actual anchor within
4px, and hold/release the first fixture answer while inspecting thinking.
Real MediaRecorder/microphone tracks remain exercised.

Focused complete Messenger and Voice drivers pass, logs
`/tmp/chatkit-messenger-anchor-final.log` and
`/tmp/chatkit-voice-gate-final.log`. Anchor displacement was 24 → 24.625px.
A complete queued gate reached the final Voice driver before the transient
thinking assertion failed. The corrected final complete gate PASSED (exit 0):
`/tmp/chatkit-connected-final-gate.log`, 281 unit tests and all seven browser
drivers. Docs truth also passed (`/tmp/chatkit-connected-docs-final.log`).

Design audit: `/tmp/connected-ai-ui-look-final.log`, zero errors across 390px
and 1440px, light/dark. Every image was visually inspected. Rubric scores:

| Image | Intent | Hierarchy | Type | Space | Colour | Detail | Phone | Truth |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Phone light | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 5 |
| Phone dark | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 5 |
| Desktop light | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 5 |
| Desktop dark | 4 | 4 | 4 | 4 | 5 | 4 | 4 | 5 |

This is fixture evidence, not a deployed dashboard. A review tarball is in
`/tmp/connected-ai-package-review`; regenerate from the verified release tree
before publishing. Temporary static preview server was stopped.

## Next

1. Complete gate/docs truth are green; inspect diff/dist, commit and push.
2. Commit/push, open non-draft PR; let forge/verify merge. Never merge manually.
3. Release through a verified path from the merged source. Apply the fleet's
   exact-artifact canary gate before consumer dependency upgrades.
4. Loki supplies durable gateway/consent and ledger adapters; accountkit owns
   resource-bound OAuth, ai-kit owns provider/budget execution, paykit owns
   plans and billing. No raw key travels in these components or login tokens.
5. ModelSheet integration and account-scoped selection come with those actual
   adapters. These standalone controls alone do not connect an application.
