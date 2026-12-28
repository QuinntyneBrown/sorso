# 063 — Decide how prices are refreshed automatically

**Status:** Open · **Type:** Epic · **Journey:** J21 · **Effort:** 0.15 days

## Goal

An agreed, lawful way to find new prices that never publishes an unchecked one.

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [480 — Record permitted catalog sources](480-record-permitted-catalog-sources.md)
- [ ] [481 — Record where price proposals may run](481-record-where-price-proposals-may-run.md)
- [ ] [482 — Write the refresh decision and acceptance criteria](482-write-the-refresh-decision-and-acceptance-criteria.md)

## Notes

- **Needs an owner decision:** which sources may be read (their terms), where it runs, and any account or key. The site itself keeps no backend or secrets.
- Record it as an ADR and add L2 requirements for the command in the next issue.
