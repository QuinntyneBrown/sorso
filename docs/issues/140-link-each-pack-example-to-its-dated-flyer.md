# 140 — Link each pack example to its dated flyer

**Status:** Completed · **Type:** Slice · **Journey:** J14 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check the cheapest small bottles, litre bottles and cans against the catalog. Put the checked date and source at each example.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [037](037-finish-the-guide-folding-topics-all-seven.md). Check L2-028.7, L2-029.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

A reversed catalog keeps the nearer of two tied cans. The three packs show their advertised sizes, amounts, stores, end dates, Toronto checks and secure flyer links. When the first flyers expire a missing size has no link and the remaining example switches to Metro.
