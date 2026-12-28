# 029 — Restyle the comparison page

**Status:** Open · **Type:** Epic · **Journey:** J11 · **Effort:** 0.425 days

## Goal

The comparison table, suggestions and empty states take the new look.

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparison-content) — Comparison content
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Side-by-side comparison](../detailed-designs/decisions/comparison/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [328 — Style the empty and one-offer comparison](328-style-the-empty-and-one-offer-comparison.md)
- [ ] [329 — Style suggestions under the comparison](329-style-suggestions-under-the-comparison.md)
- [ ] [330 — Line up two offer columns](330-line-up-two-offer-columns.md)
- [ ] [331 — Highlight a comparison winner or tie](331-highlight-a-comparison-winner-or-tie.md)
- [ ] [332 — Style comparisons without a flyer winner](332-style-comparisons-without-a-flyer-winner.md)
- [ ] [333 — Align three offers on phones](333-align-three-offers-on-phones.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/compare/`. Values still align by attribute at 360px (L2-025.8).
- Depends on 008.
