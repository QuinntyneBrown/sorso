# 191 — Load the calculator when it is needed

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Keep the calculator form out of the first transfer unless a shopper requests it. A direct link opens it immediately. Scrolling to the section loads the same working form.

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance
- [L2-010](../specs/L2.md#l2-010-truth-calculator) — Truth Calculator

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)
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

- Check L2-052.3 and L2-053.2. Keep direct navigation, keyboard focus and both calculator layouts in the accessibility runs.

## Done

The browser initially found the form bundle before scrolling. It now verifies no initial calculator request, a working calculation after scrolling and price focus on a direct link. Initial compressed JavaScript fell from 149.5 KB to 130.5 KB. Both themes and widths still scan the loaded calculator.

A repeat run caught the calculator placeholder being replaced while Playwright waited for its position to settle. The page object now scrolls in a single DOM operation and waits for the real control. The same check covers the radar placeholder.
