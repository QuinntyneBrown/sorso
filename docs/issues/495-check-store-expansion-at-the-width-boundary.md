# 495 — Check store expansion at the width boundary

**Status:** Open · **Type:** Slice · **Journey:** J08 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

At 360px and 767px, expand by keyboard and reach the last store. At 768px check all stores are visible without a toggle. Preserve numbering and pin access.

## Requirements

- [L2-019](../specs/L2.md#l2-019-store-radar) — Store radar

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [026](026-show-a-short-store-list-on-phones.md). Check L2-019.1, L2-019.5, L2-019.6.
- Depends on [494](494-show-and-expand-the-short-phone-store-list.md).
