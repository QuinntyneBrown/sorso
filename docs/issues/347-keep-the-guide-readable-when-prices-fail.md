# 347 — Keep the guide readable when prices fail

**Status:** Open · **Type:** Slice · **Journey:** J14 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply loading, unavailable prices and retry states to the chart alone. Verify topic navigation still works.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide

## Design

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

- Part of [036](036-restyle-the-buyers-guide.md). Check L2-028.6.
- Depends on [008](008-move-the-app-shell-to-the-design.md), [346](346-apply-the-pack-chart-design.md).
