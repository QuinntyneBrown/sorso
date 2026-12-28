# 061 — Add Giant Tiger and Shoppers Drug Mart stores

**Status:** Open · **Type:** Epic · **Journey:** J21 · **Effort:** 0.6 days

## Goal

Both chains appear as stores with measured distances and checked prices.

## Requirements

- [L2-007](../specs/L2.md#l2-007-store-list-integrity) — Store list integrity
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labels) — Distance and travel-time labels
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [468 — Record the Giant Tiger branch](468-record-the-giant-tiger-branch.md)
- [ ] [469 — Record the Shoppers Drug Mart branch](469-record-the-shoppers-drug-mart-branch.md)
- [ ] [470 — Separate fixture counts from store additions](470-separate-fixture-counts-from-store-additions.md)
- [ ] [471 — Check Giant Tiger travel and branch facts](471-check-giant-tiger-travel-and-branch-facts.md)
- [ ] [472 — Check Shoppers travel and branch facts](472-check-shoppers-travel-and-branch-facts.md)
- [ ] [473 — Add the verified Giant Tiger record](473-add-the-verified-giant-tiger-record.md)
- [ ] [474 — Add the verified Shoppers record](474-add-the-verified-shoppers-record.md)
- [ ] [475 — Check the Giant Tiger water listing](475-check-the-giant-tiger-water-listing.md)
- [ ] [476 — Check the Shoppers water listing](476-check-the-shoppers-water-listing.md)

## Notes

- **Needs an owner decision:** which branch of each chain to measure. Every address, distance, hour and price needs a source; never guess.
- This changes the fixed "8 stores" and the notes of L2-007; update L2 first. Tests keep the fixture catalog.
- Depends on 002.
