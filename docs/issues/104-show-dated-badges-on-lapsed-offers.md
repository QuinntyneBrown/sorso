# 104 — Show dated badges on lapsed offers

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Reveal the ten lapsed fixture prices on December 31. Give each a status, date and icon and keep each out of the ranking and scoring.

## Requirements

- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: the existing badges already match the required state
- [x] 4. HTML mocks match the design (UI) — N/A: the existing badges already match the required state
- [x] 5. Design system updated (UI) — N/A: the existing badges already match the required state
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [017](017-say-so-when-the-leaderboard-has-no.md). Check L2-030.1, L2-030.2, L2-030.3.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Replacing the stale date label caused the check to fail. With it restored, the ten old prices show nine expiry dates, one stale check date and ten icons. No rank or score remains. The Metro still offer expired while its other flyer continued.
