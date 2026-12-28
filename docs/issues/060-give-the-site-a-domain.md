# 060 — Give the site a domain

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 1 day

## Goal

sorso is reached at its own name over HTTPS.

## Requirements

- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)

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

- **Needs an owner decision and account:** the domain name, registrar and payment. L2-037.3 forbids a `CNAME` until one is chosen. Set the share and canonical addresses to it.
- Depends on 059.
