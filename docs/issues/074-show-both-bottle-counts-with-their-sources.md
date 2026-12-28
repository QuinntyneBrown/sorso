# 074 — Show both bottle counts with their sources

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 0.125 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Place the sourced counts and difference below the best buy. Explain the flyer basis, show one offer without a difference, and hide the section with none.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.1, L2-062.3, L2-062.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [073](073-select-the-two-still-flyers-for-one-dollar.md).

## Done

Both browser tests failed without the section. They now verify the fixture comparison, both listing links, the single-offer state and expiry without a reload. The Prices design in Magic Patterns and the three one-dollar mocks supply the layout.
