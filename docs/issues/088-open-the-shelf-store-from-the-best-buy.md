# 088 — Open the shelf store from the best buy

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Open the correct store dossier and return focus to the shelf control on close.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [012](012-complete-the-best-buy-shelf-price-actions.md). Check L2-002.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The browser initially found no store actions. Both buttons now open the named shelf store instead of the winning flyer store. Each close returns focus to its own opener.
