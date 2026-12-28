# 027 — Restyle the store dossier

**Status:** Completed · **Type:** Epic · **Journey:** J09 · **Effort:** 0.3 days

## Goal

The dossier takes the new drawer and sheet, including offers in the new rows.

## Requirements

- [L2-020](../specs/L2.md#l2-020-store-dossier) — Store dossier
- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content

## Design

- [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [290 — Style the dossier drawer and phone sheet](290-style-the-dossier-drawer-and-phone-sheet.md)
- [x] [291 — Lay out dossier contact and hours facts](291-lay-out-dossier-contact-and-hours-facts.md)
- [x] [292 — Lay out dossier access and travel facts](292-lay-out-dossier-access-and-travel-facts.md)
- [x] [293 — Group the dossier offers by status](293-group-the-dossier-offers-by-status.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `dialogs/dossier/`, `pages/not-found/store.html`.
- Depends on 015, 023, 024.
