# 024 — Restyle the proof dialog

**Status:** Open · **Type:** Slice · **Journey:** J15 · **Effort:** 1 day

## Goal

The proof of a price shows as the designed receipt.

## Requirements

- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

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
- Mocks: `dialogs/proof/`. Test each variant and the source link (L2-029.2-4).
- Depends on 008.
