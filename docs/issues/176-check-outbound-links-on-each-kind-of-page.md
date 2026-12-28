# 176 — Check outbound links on each kind of page

**Status:** Completed · **Type:** Slice · **Journey:** J22 · **Effort:** 0.075 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Assert safe relationship attributes and catalog-derived URLs for sources, directions and guide links. No visitor data in the URLs.

## Requirements

- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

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

- Part of [054](054-acceptance-tests-for-direct-paths-security-and.md). Check L2-055.2.
- Depends on [002](002-pin-browser-tests-to-a-fixture-catalog.md).

## Done

For every store and offer route and each main view with links, compared outbound destinations to catalog sources, known guide references, the fixed postcode and store addresses or the public store telephone. All external web links open with noopener and noreferrer. Removing noreferrer from a map link failed the browser check.

The full browser run caught the blank ticket’s leaderboard link changing focus during the next action. Assert the destination heading has focus after following the link, before opening the first row.
