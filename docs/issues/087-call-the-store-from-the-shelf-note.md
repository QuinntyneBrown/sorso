# 087 — Call the store from the shelf note

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Build the call link from the shelf store phone. Omit the action when the store publishes no phone.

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

The browser initially found no call links. It now checks the actual two phone destinations, including the store name and formatted number, and verifies the missing-phone state leaves only the other store callable.
