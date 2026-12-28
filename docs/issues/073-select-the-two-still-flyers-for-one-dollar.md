# 073 — Select the two still flyers for one dollar

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Use the best buy and the next eligible still flyer. The fixture yields 7.3 and 4.0 bottles, 3.3 apart. Retain a lone offer and omit shelf prices.

## Requirements

- [L2-062](../specs/L2.md#l2-062-one-dollar-buys) — One dollar buys

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.1, L2-062.3, L2-062.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [072](072-calculate-bottles-per-dollar-exactly.md).
