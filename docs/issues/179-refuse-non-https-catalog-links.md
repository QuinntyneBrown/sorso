# 179 — Refuse non-HTTPS catalog links

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Exercise bad offer and store URLs. Keep invalid links out of rendered anchors and follow the catalog rejection rules.

## Requirements

- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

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

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-056.4.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

The build rejects HTTP offer and FTP store sources. Browser fixtures confirm that the best buy and store omit those links. A chat card previously kept an empty anchor and arrow. It now gives the check date and “No source link” as text. The [Chat design](https://www.magicpatterns.com/os/cbWCMGpKdjGk646jqfgXzk?file=mdBk1KDxqqWn7YrgMG2aNU), missing-source mock, conversation guidance, 170 mocks, 81 design pages and 152 contrast checks pass.
