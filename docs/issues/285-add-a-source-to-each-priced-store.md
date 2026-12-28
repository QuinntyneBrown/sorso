# 285 — Add a source to each priced store

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Link the actual lowest offer from each store row. Keep the shelf warning visible and do not add a price to an empty store.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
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

- Part of [025](025-restyle-the-store-radar-and-list.md). Check L2-019.4, L2-029.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [003](003-show-each-stores-true-lowest-price-on.md).

## Done

Verified seven exact listing links, source labels, Toronto dates including an offset crossing midnight, warnings on the five chain observations and no price link for Costco.
