# 072 — Calculate bottles per dollar exactly

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Derive tenths of a 500 mL bottle from the unrounded volume and advertised price. Round half up once. A missing volume produces no count.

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

- Part of [013](013-add-one-dollar-buys.md). Check L2-062.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
