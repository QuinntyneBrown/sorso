# 137 — Fold guide topics on phones

**Status:** Completed · **Type:** Slice · **Journey:** J14 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Below 768px use keyboard-operable headings with an expanded state. Keep the full text readable on wider screens.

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

- Part of [037](037-finish-the-guide-folding-topics-all-seven.md). Check L2-028.1.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md), [136](136-complete-the-guide-topic-list.md).

## Done

Keyboard checks at 360px and 767px cover all seven button relationships and independent state. At 768px the links and all seven bodies return.
