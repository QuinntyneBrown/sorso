# 213 — Check a reopened deal card after sharing

**Status:** Completed · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Verify the shared URL reopens the named offer and re-evaluates its status after expiry. Share no visitor information.

## Requirements

- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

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

- Part of [052](052-acceptance-tests-for-comparison-list-and-deal.md). Check L2-027.1, L2-027.5.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Verified the captured URL has no query or fragment, reopens the same offer and shows the Toronto expiry after the date advances. A changed route failed the test. Both the compare and ticket journeys remain covered in this epic.
