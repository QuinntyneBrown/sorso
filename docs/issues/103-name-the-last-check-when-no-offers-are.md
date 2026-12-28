# 103 — Name the last check when no offers are current

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Distinguish an empty market from empty search results. Replace the zero tally with a last-checked date and an action for lapsed prices.

## Requirements

- [L2-044](../specs/L2.md#l2-044-no-match-and-no-current-states) — No-match and no-current states
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings

## Design

- [Device state, notices and recovery](../detailed-designs/platform/resilience-notices/README.md)
- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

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

- Part of [017](017-say-so-when-the-leaderboard-has-no.md). Check L2-044.3, L2-030.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

No current offers was missing when all prices had lapsed. The dated state now distinguishes that situation from filters, and a counted button reveals and hides all 16 older fixture offers. Keyboard focus stays on the button. Prices includes a separate preview for this state.
