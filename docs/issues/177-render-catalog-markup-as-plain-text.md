# 177 — Render catalog markup as plain text

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Substitute harmless markup in a fixture label. Verify its text appears without creating elements or running code.

## Requirements

- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-056.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
