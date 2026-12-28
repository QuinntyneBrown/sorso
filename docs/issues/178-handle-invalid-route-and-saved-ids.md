# 178 — Handle invalid route and saved IDs

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Test malformed and unknown IDs in links and saved choices. Verify a usable page and no side effects.

## Requirements

- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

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

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-056.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Malformed and unknown store and deal paths return 404, leave stored choices alone and provide recovery links. Invalid saved IDs are discarded before the cap, unknown comparison IDs are removed and a retired ticket row stays removable. Relaxing the ID syntax broke the saved-state checks.
