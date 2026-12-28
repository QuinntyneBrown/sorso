# 064 — Propose a price refresh for review

**Status:** Open · **Type:** Epic · **Journey:** J21 · **Effort:** 0.4 days

## Goal

A maintainer runs or is sent a proposed catalog change with sources, and approves it before publishing.

## Requirements

- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema
- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [483 — Read one approved source into a proposal](483-read-one-approved-source-into-a-proposal.md)
- [ ] [484 — Check proposal links and flyer windows](484-check-proposal-links-and-flyer-windows.md)
- [ ] [485 — Keep unconfirmed shelf proposals unranked](485-keep-unconfirmed-shelf-proposals-unranked.md)
- [ ] [486 — Keep unknown proposal sizes unsized](486-keep-unknown-proposal-sizes-unsized.md)
- [ ] [487 — Validate the proposed catalog without publishing](487-validate-the-proposed-catalog-without-publishing.md)
- [ ] [488 — Produce a reviewable price change report](488-produce-a-reviewable-price-change-report.md)
- [ ] [489 — Verify a dry run leaves published prices alone](489-verify-a-dry-run-leaves-published-prices-alone.md)

## Notes

- **Depends on the owner decision in the previous issue**, including any account it needs.
- README "Not done yet": automatic price refresh. An unknown pack size stays `unsized`; nothing is published without review. Re-split if the chosen approach is larger.
- Depends on 063, 006.
