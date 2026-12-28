# 054 — Acceptance tests for direct paths, security and privacy

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 1.5 days

## Goal

Every direct path renders from a plain server, and hostile text, routes and links are harmless.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build
- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths
- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface
- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)
- [State verification and traceability](../detailed-designs/delivery/verification/README.md)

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

- L2-036.1 and .4, L2-037, L2-054.2, L2-055.2, L2-056.1-2 and .4.
- Depends on 002.
