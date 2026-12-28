# 321 — Show invalid record notices on direct routes

**Status:** Completed · **Type:** Slice · **Journey:** J19 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Move the existing dropped-record warning to the shared notice area. Ensure a linked deal or list receives it once without leaking invalid details.

## Requirements

- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records

## Design

- [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [009](009-restyle-notices-and-toasts-and-finish-their.md). Check L2-045.1, L2-045.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

Tested a missing store on the direct card, list, comparison, guide, chat and home routes. Dismissal removes the only notice. The rejected price and name stay out of the page and figures.
