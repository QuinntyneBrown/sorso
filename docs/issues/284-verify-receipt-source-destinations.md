# 284 — Verify receipt source destinations

**Status:** Completed · **Type:** Slice · **Journey:** J15 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Check each proof variant’s link points to the selected record in a protected new tab, and the missing-link state cannot direct elsewhere.

## Requirements

- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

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

- Part of [024](024-restyle-the-proof-dialog.md). Check L2-029.4.
- Depends on [008](008-move-the-app-shell-to-the-design.md).

## Done

Clicked flyer, chain, unsized and range receipt sources with intercepted listing responses. Each tab has the exact fixture URL, no opener or referrer. An invalid source retains the check date and no link.
