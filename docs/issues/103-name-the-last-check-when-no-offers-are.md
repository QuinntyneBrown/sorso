# 103 — Name the last check when no offers are current

**Status:** Open · **Type:** Slice · **Journey:** J16 · **Effort:** 0.075 days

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

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [017](017-say-so-when-the-leaderboard-has-no.md). Check L2-044.3, L2-030.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).
