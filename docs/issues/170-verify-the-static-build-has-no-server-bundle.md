# 170 — Verify the static build has no server bundle

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Inspect the production tree for a browser entry point and the absence of server artifacts. Exercise installation and build from a clean checkout.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-036.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

A clean checkout built with npm ci and npm run build without changing any tracked file. The static check requires a nonempty local browser entry, rejects server output and caught an unexpected server.mjs in an isolated build copy. It runs after every production build in npm test.
