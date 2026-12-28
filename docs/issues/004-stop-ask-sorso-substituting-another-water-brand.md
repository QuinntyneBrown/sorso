# 004 — Stop Ask sorso substituting another water, brand or store

**Status:** Completed · **Type:** Slice · **Journey:** J17 · **Effort:** 1.5 days

## Goal

A question about something the catalog does not hold gets "we do not have it", never a different product.

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-sorso) — Ask sorso

## Design

- [Ask sorso](../detailed-designs/discovery/ask-sorso/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 4. HTML mocks match the design (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 5. Design system updated (UI) — N/A: corrects wording or data already designed; no new layout
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- L2-061.9. `chat-page/query.ts:101` maps "purified" and "spring" to still water, so "cheapest purified water" returns spring water.
- Unknown brand and store names are ignored today and another offer is named.
- Include the reply to unrelated questions that mention water, such as "Is tap water safe in Mississauga?" (today it gets a price).
- Depends on 002.

## Done

- "Spring" and "purified" now ask for that water. No purified flyer price is current, so the reply says so.
- An unlisted brand, store or kind of water gets "I have no price for …" and no offer. The words come from the designed `pages/chat/nothing-found.html`; a store reads "at …".
- A question that only mentions water gets the scope reply. Tap water gets the designed `guide-answer.html` reply and a link to "Once it is home" in the Guide.
- `search_water_offers` takes a new optional `water` argument (`L2-060`).
- Limit: basic search cannot know every name. It finds a short list anywhere, and other names after "at" or "from" and beside "water", "price", "deals" or "of". A name elsewhere can be missed, and an unusual adjective there can be read as a name.
