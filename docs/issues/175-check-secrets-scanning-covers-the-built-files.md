# 175 — Check secrets scanning covers the built files

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use a harmless test marker in an isolated sample to exercise failure and verify the repository and build are both scanned.

## Requirements

- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface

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

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-054.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

In an isolated local fixture the scanner found harmless key headers in a tracked file, a new file and an ignored build artifact, naming each path without echoing its contents. Omitting the build directory made the test fail. The real repository and output also passed npm run test:secrets.
