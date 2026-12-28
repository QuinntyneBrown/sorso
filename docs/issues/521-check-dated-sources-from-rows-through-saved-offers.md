# 521 — Check dated sources from rows through saved offers

**Status:** Completed · **Type:** Slice · **Journey:** J15 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify that a shopper can identify the checked date and source of the chosen record from the offer row, its dossier, the saved ticket, comparison and deal card.

## Requirements

- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)
- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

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

- Check L2-029.1 together with the existing hero, shelf, guidance, assistant, receipt, calculator and store coverage. Match the exact listing, even when two records share a store.

## Done

Checked two records at one store across comparison, leaderboard, dossier and card, then saved one to the ticket. Every date and protected URL stays with its record. This complements the existing hero, guide, calculator, shelf, store and assistant tests.
