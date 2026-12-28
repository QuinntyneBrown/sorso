# 464 — Check published compression and freshness

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify compressed assets, cache headers, current catalog hash and an uncached return to the deployed home page. Record response evidence.

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)
- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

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

- Part of [059](059-choose-a-host-and-publish-the-site.md). Check L2-036.4, L2-038.1.
- Depends on [462](462-publish-the-checked-main-build.md).
