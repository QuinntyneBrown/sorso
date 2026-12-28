# 037 — Finish the guide: folding topics, all seven listed, dated claims

**Status:** Open · **Type:** Epic · **Journey:** J14 · **Effort:** 0.4 days

## Goal

All seven topics can be reached and folded on a phone, and every availability claim is dated and sourced.

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [Guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [136 — Complete the guide topic list](136-complete-the-guide-topic-list.md)
- [ ] [137 — Fold guide topics on phones](137-fold-guide-topics-on-phones.md)
- [ ] [138 — Open and focus a linked guide topic](138-open-and-focus-a-linked-guide-topic.md)
- [ ] [139 — Date availability claims in the guide](139-date-availability-claims-in-the-guide.md)
- [ ] [140 — Link each pack example to its dated flyer](140-link-each-pack-example-to-its-dated-flyer.md)
- [ ] [141 — Check the named sources for guide advice](141-check-the-named-sources-for-guide-advice.md)
- [ ] [142 — Keep guide text when prices fail](142-keep-guide-text-when-prices-fail.md)

## Notes

- Folding topics below 768px (L2-028.1-2).
- "Once it is home" and "How we check" are missing from the topic list and `TOPICS`.
- `guide-page/guide.content.ts:52` hard-codes where store brands are sold, with no date (L2-028.4, L2-035).
- The "on a flyer from ... at ..." line has no source link (L2-029.1).
- Use the current guide and carry its links, sources and states through [036](036-restyle-the-buyers-guide.md).
