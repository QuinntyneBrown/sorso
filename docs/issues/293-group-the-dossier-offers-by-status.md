# 293 — Group the dossier offers by status

**Status:** Open · **Type:** Slice · **Journey:** J09 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Apply the restyled offer rows to the current, upcoming and lapsed groups. Render the unpriced store’s audit note in the empty variant.

## Requirements

- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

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

- Part of [027](027-restyle-the-store-dossier.md). Check L2-021.2, L2-021.3.
- Depends on [015](015-give-every-offer-row-all-its-facts.md), [023](023-restyle-the-score-dialog-and-say-the.md), [024](024-restyle-the-proof-dialog.md).
