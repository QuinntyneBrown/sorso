# 352 — Check every exact conversion and half-cent

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Cover the conversion table, the tie at half a cent and all units for a missing size with fixed expected results.

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- Part of [005](005-cover-conversion-status-and-score-rules-with.md). Check L2-009.1, L2-009.2, L2-009.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
