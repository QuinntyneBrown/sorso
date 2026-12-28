# 503 — Follow a qualifying shelf price through every best buy

**Status:** Completed · **Type:** Slice · **Journey:** J21 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Follow one shelf price through the best buy, comparison, ticket, card and chat. Verify its advertised pack, price, source, date and caveat on the ticket.

## Requirements

- [L2-035](../specs/L2.md#l2-035-no-invented-facts) — No invented facts

## Design

- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [x] 4. HTML mocks match the design (UI) — N/A: no visible change
- [x] 5. Design system updated (UI) — N/A: no visible change
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Check L2-035.5. Identified by the criterion review in [452](452-report-uncovered-acceptance-criteria.md).

## Done

Followed the No Frills shelf observation across five views. The ticket shows its price, pack, qualification, observation date and original source. Removing the lower-price wording failed the check.
