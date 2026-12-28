# 015 — Give every offer row all its facts in the chosen unit

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 2 days

## Goal

On a phone and in the dossier, a row shows the advertised price, the drive estimate and prices in the chosen unit.

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking
- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher

## Design

- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md)
- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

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

- `.ledger__side` is hidden below 768px, so the advertised price appears only after "More" (L2-006.2, L2-006.9).
- `offer-row/offer-view.ts:99` always writes "per L" whatever the unit (L2-008.2).
- Expanded rows lack the drive minutes (L2-006.3).
- Add the per-row "One dollar buys" water level from the leaderboard mock, with a text equivalent.
- Check that shelf caveats and pack ranges may stay behind "More" (L2-006.4, L2-006.8).
- Depends on 014, 013.
