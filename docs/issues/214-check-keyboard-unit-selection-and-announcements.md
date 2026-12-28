# 214 — Check keyboard unit selection and announcements

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Move between all three prices with the arrow keys. Verify one live announcement per change and the saved choice on reload.

## Requirements

- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher

## Design

- [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [053](053-acceptance-tests-for-storage-loading-offline-and.md). Check L2-008.1, L2-008.4, L2-008.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Removing the spoken prefix failed the check. Each of four arrows updates focus, the sole tab stop and the price. The live region changes once per choice and stays silent on reload with the saved choice.
