# 036 — Restyle the buyer's guide

**Status:** Open · **Type:** Epic · **Journey:** J14 · **Effort:** 0.275 days

## Goal

The guide and pack chart take the new look.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [Guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [344 — Lay out the guide contents](344-lay-out-the-guide-contents.md)
- [ ] [345 — Set guide typography and references](345-set-guide-typography-and-references.md)
- [ ] [346 — Apply the pack chart design](346-apply-the-pack-chart-design.md)
- [ ] [347 — Keep the guide readable when prices fail](347-keep-the-guide-readable-when-prices-fail.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/guide/`. Lines at most 75 characters (L2-028.5).
- Depends on 008.
