# 358 — Check the persistent price warning on every route

**Status:** Completed · **Type:** Slice · **Journey:** J16 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check both causes of the warning, the last check date and the absence of any dismissal. Include direct navigation on the eighth Toronto day.

## Requirements

- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings

## Design

- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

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

- Check L2-030.4 and D-04. Keep these assertions through the visual update in [320](320-apply-the-lasting-notice-pattern.md).

## Done

The check failed with the age threshold changed to eight. The warning appears on every tested route on day eight, carries the original date, lacks a dismiss button and also appears when a recently checked catalog runs out of prices.
