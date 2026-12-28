# 027 — Restyle the store dossier

**Status:** Open · **Type:** Slice · **Journey:** J09 · **Effort:** 2 days

## Goal

The dossier takes the new drawer and sheet, including offers in the new rows.

## Requirements

- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier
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

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `dialogs/dossier/`, `pages/not-found/store.html`.
- Depends on 015, 023, 024.
