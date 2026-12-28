# 037 — Finish the guide: folding topics, all seven listed, dated claims

**Status:** Open · **Type:** Slice · **Journey:** J14 · **Effort:** 2 days

## Goal

All seven topics can be reached and folded on a phone, and every availability claim is dated and sourced.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Folding topics below 768px (L2-028.1-2).
- "Once it is home" and "How we check" are missing from the topic list and `TOPICS`.
- `guide-page/guide.content.ts:52` hard-codes where store brands are sold, with no date (L2-028.4, L2-035).
- The "on a flyer from ... at ..." line has no source link (L2-029.1).
- Depends on 036.
