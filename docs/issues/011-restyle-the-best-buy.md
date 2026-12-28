# 011 — Restyle the best buy

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 3 days

## Goal

The best buy shows as the price at the waterline, with its facts and countdown, in the current and no-deal views.

## Requirements

- [L2-002](../specs/L2.md#l2-002-best-buy-content) — Best buy content
- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/home/`. Keep heading, price and store visible without scrolling at 360x640 and 1280x720 (L2-002.3).
- Include the "Compare prices" link in the mocks.
- Depends on 008.
