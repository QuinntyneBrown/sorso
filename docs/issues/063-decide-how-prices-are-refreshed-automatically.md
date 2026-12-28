# 063 — Decide how prices are refreshed automatically

**Status:** Open · **Type:** Slice · **Journey:** J21 · **Effort:** 1 day

## Goal

An agreed, lawful way to find new prices that never publishes an unchecked one.

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-build-and-validation-of-the-catalog) — Reproducible build and validation of the catalog
- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema and validation](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: decision only
- [ ] 4. HTML mocks match the design (UI) — N/A: decision only
- [ ] 5. Design system updated (UI) — N/A: decision only
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- **Needs an owner decision:** which sources may be read (their terms), where it runs, and any account or key. The site itself keeps no backend or secrets.
- Record it as an ADR and add L2 requirements for the command in the next issue.
