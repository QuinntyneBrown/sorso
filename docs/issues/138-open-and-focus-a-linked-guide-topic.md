# 138 — Open and focus a linked guide topic

**Status:** Completed · **Type:** Slice · **Journey:** J14 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

A sizes fragment and a topic link both open the right panel, scroll into view and focus the heading.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide

## Design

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

- Part of [037](037-finish-the-guide-folding-topics-all-seven.md). Check L2-028.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [137](137-fold-guide-topics-on-phones.md).

## Done

Open sizes and the older verification fragment on a phone. Check the expanded button has focus in view. Activate a desktop contents entry by keyboard, then return to a narrow screen.
