# 059 — Choose a host and publish the site

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 2 days

## Goal

A shopper can open sorso at a public address, deployed from `main` only after the checks pass.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build
- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning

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

- **Needs an owner decision and account:** the host. Nothing is chosen; the repository has no deploy or CI workflow.
- The host must serve direct paths without rewrite rules, compress, and not cache the old catalog (L2-037, L2-038.1).
- Depends on 058.
