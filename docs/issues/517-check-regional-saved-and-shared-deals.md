# 517 — Check regional names in saved and shared deals

**Status:** Completed · **Type:** Slice · **Journey:** J13 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

From an outside branch, follow the offer to its deal, copied text, proof and saved ticket. Check each store name against the same region label.

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-stores-with-no-price) — Leaderboard coverage and stores with no price
- [L2-026](../specs/L2.md#l2-026-la-mia-lista) — La Mia Lista
- [L2-027](../specs/L2.md#l2-027-deal-card) — Deal card
- [L2-029](../specs/L2.md#l2-029-provenance-on-every-offer) — Provenance on every offer

## Design

- [La Mia Lista and deal card](../detailed-designs/decisions/lista-deal-card/README.md)
- [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-provenance/README.md)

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

- Check L2-005.4. Follow-up to [269](269-check-store-exclusions-and-audit-notes.md). Exercise regional status in the intercepted test catalog only.

## Done

The same regional name appears on a direct deal, its proof dialog, copied text and saved ticket. The test failed without the shared location qualifier.
