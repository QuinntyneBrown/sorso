# 032 — Restyle La Mia Lista

**Status:** Open · **Type:** Epic · **Journey:** J12 · **Effort:** 0.35 days

## Goal

The list shows as the designed store ticket.

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-050](../specs/L2.md#l2-050-original-brand-and-design-tokens) — Original brand and design tokens

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [334 — Style the blank ticket](334-style-the-blank-ticket.md)
- [ ] [335 — Style a current ticket line](335-style-a-current-ticket-line.md)
- [ ] [336 — Style remove and undo on the ticket](336-style-remove-and-undo-on-the-ticket.md)
- [ ] [337 — Style lapsed and missing ticket lines](337-style-lapsed-and-missing-ticket-lines.md)
- [ ] [338 — Style the ticket saving](338-style-the-ticket-saving.md)
- [ ] [339 — Fit a full ticket and its refusal](339-fit-a-full-ticket-and-its-refusal.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- Mocks: `pages/lista/`.
- Depends on 008.
