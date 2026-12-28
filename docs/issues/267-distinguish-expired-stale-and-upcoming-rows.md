# 267 — Distinguish expired, stale and upcoming rows

**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the dated badges and group headings from the mocks, without assigning ranks or scores.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings
- [L2-033](../specs/L2.md#l2-033-prices-without-a-window-and-offers-not-yet-started) — Prices without a window, and offers not yet started

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)
- [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [014](014-restyle-the-leaderboard-and-the-unpriced-stores.md). Check L2-006.3, L2-030.2, L2-033.6.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [263](263-apply-the-ranked-row-grid.md).
