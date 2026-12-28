# 519 — Keep the radar flyer tied to its own source

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Show the winning flyer’s own expiry, conditions, check date and source even when the store’s lowest offer is a shelf observation.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection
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

- Exercise a store that has both kinds of price. The ordinary store row must keep the lower chain listing. Check L2-019.4 and L2-029.1.

## Done

A fixture joins two existing records at one store. The highlighted winner keeps the membership condition, end date and Dec 27 flyer source. The regular row still links the lower Dec 24 chain observation.
