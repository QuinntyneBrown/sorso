# 062 — Add an Ontario Costco price

**Status:** Open · **Type:** Epic · **Journey:** J21 · **Effort:** 0.15 days

## Goal

Costco shows a checked water price instead of "no price found".

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [477 — Check for Ontario warehouse price evidence](477-check-for-ontario-warehouse-price-evidence.md)
- [ ] [478 — Obtain a dated Costco source if none is public](478-obtain-a-dated-costco-source-if-none-is.md)
- [ ] [479 — Publish only an applicable Ontario Costco listing](479-publish-only-an-applicable-ontario-costco-listing.md)

## Notes

- **Needs the owner:** probably a Costco membership or a shelf visit. If no Ontario price can be sourced, leave the store unpriced.
- Depends on 002.
