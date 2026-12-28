# 192 — Check every part of the lapsed best buy

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Move to the fixture’s no-deal day. Verify the last check, struck-through price, “Not today's price” and the working reveal action.

## Requirements

- [L2-001](../specs/L2.md#l2-001-best-buy-selection) — Best buy selection

## Design

- [Best Buy of the Week](../detailed-designs/discovery/best-buy/README.md)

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

- Part of [050](050-acceptance-tests-for-the-best-buy-and.md). Check L2-001.6.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Changing the warning made the check fail. With the warning restored, Dec 31 shows the check date and the crossed-out last price. Revealing the ten expired or stale offers moves focus to their list.
