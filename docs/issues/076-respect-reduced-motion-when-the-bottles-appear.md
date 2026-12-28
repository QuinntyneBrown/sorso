# 076 — Respect reduced motion when the bottles appear

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 0.1 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the counting state as the bottles enter view. With reduced motion the final count and fills appear immediately.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [075](075-draw-the-last-bottle-to-its-fractional-level.md).
