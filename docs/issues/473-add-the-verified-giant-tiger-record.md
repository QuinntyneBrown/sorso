# 473 — Add the verified Giant Tiger record

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Replace the unmeasured note with one validated branch. Confirm list, radar and direct store path without assuming a price.

## Requirements

- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Water price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)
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

- Part of [061](061-add-giant-tiger-and-shoppers-drug-mart.md). Check L2-007.1, L2-007.2, L2-023.1, L2-035.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [470](470-separate-fixture-counts-from-store-additions.md), [471](471-check-giant-tiger-travel-and-branch-facts.md).
