# 033 — Complete the ticket: a sum per kind and visible warnings

**Status:** Completed · **Type:** Epic · **Journey:** J12 · **Effort:** 0.375 days

## Goal

The ticket compares still with still and sparkling with sparkling, and visibly marks lapsed lines.

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [121 — Compute a ticket saving separately for each kind](121-compute-a-ticket-saving-separately-for-each-kind.md)
- [x] [122 — Print the two savings on separate ticket stubs](122-print-the-two-savings-on-separate-ticket-stubs.md)
- [x] [123 — Make the lapsed ticket warning visible](123-make-the-lapsed-ticket-warning-visible.md)
- [x] [124 — Name the shelf alternative on the ticket](124-name-the-shelf-alternative-on-the-ticket.md)
- [x] [125 — Verify ticket order on reload and undo](125-verify-ticket-order-on-reload-and-undo.md)
- [x] [126 — Retain a removable missing ticket line](126-retain-a-removable-missing-ticket-line.md)
- [x] [127 — Enforce the thirty-offer ticket limit](127-enforce-the-thirty-offer-ticket-limit.md)

## Notes

- One stub for each kind with two or more prices (L2-026.8); today all are compared together.
- "Not a current price" is screen-reader only (L2-026.4).
- Add the lower shelf price line from the mocks.
- Add these behaviours to the current ticket and carry them into [032](032-restyle-la-mia-lista.md).
