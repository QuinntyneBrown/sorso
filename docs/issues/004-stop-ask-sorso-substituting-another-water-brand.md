# 004 — Stop Ask sorso substituting another water, brand or store

**Status:** Open · **Type:** Slice · **Journey:** J17 · **Effort:** 1.5 days

## Goal

A question about something the catalog does not hold gets "we do not have it", never a different product.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 4. HTML mocks match the design (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 5. Design system updated (UI) — N/A: corrects wording or data already designed; no new layout
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- L2-061.9. `chat-page/query.ts:101` maps "purified" and "spring" to still water, so "cheapest purified water" returns spring water.
- Unknown brand and store names are ignored today and another offer is named.
- Include the reply to unrelated questions that mention water, such as "Is tap water safe in Mississauga?" (today it gets a price).
- Depends on 002.
