# 467 — Use the public name on links and shares

**Status:** Open · **Type:** Slice · **Journey:** J22 · **Effort:** 0.05 days

**Reserved for:** `sorso-codex-065` only. Other processes must skip this issue.

## Goal

Set the canonical address and verify a deal share and direct store route use the approved HTTPS name without visitor parameters.

## Requirements

- [L2-037](../specs/L2.md#l2-037-direct-paths) — Direct paths

## Design

- [Static build, performance, security and privacy](../detailed-designs/delivery/static-build/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) — N/A: no visible change
- [ ] 4. HTML mocks match the design (UI) — N/A: no visible change
- [ ] 5. Design system updated (UI) — N/A: no visible change
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Part of [060](060-give-the-site-a-domain.md). Check L2-037.1.
- Depends on [059](059-choose-a-host-and-publish-the-site.md), [466](466-configure-the-approved-name-and-https.md).
