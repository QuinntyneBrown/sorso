# 057 — Measure load and interaction performance

**Status:** Open · **Type:** Epic · **Journey:** J22 · **Effort:** 0.825 days

## Goal

A command fails when the best buy is slow to appear or an interaction lags on a mid-range phone.

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance
- [L2-016](../specs/L2.md#l2-016-filters) — Filters
- [L2-008](../specs/L2.md#l2-008-unit-switcher) — Unit switcher
- [L2-018](../specs/L2.md#l2-018-filter-usability) — Filter usability

## Design

- [Static build, performance, security](../detailed-designs/delivery/static-build/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [ ] [433 — Record the performance measurement tool](433-record-the-performance-measurement-tool.md)
- [ ] [434 — Collect five fresh production navigations](434-collect-five-fresh-production-navigations.md)
- [ ] [435 — Time the first visible best buy](435-time-the-first-visible-best-buy.md)
- [ ] [436 — Check the largest contentful paint](436-check-the-largest-contentful-paint.md)
- [ ] [437 — Check cumulative layout shift](437-check-cumulative-layout-shift.md)
- [ ] [438 — Check total blocking time](438-check-total-blocking-time.md)
- [ ] [439 — Keep text visible while fonts load](439-keep-text-visible-while-fonts-load.md)
- [ ] [440 — Build an isolated 200-offer performance fixture](440-build-an-isolated-200-offer-performance-fixture.md)
- [ ] [441 — Measure a unit switch on 200 offers](441-measure-a-unit-switch-on-200-offers.md)
- [ ] [442 — Measure a filter change on 200 offers](442-measure-a-filter-change-on-200-offers.md)
- [ ] [443 — Measure a sort on 200 offers](443-measure-a-sort-on-200-offers.md)
- [ ] [444 — Measure opening a drawer on 200 offers](444-measure-opening-a-drawer-on-200-offers.md)
- [ ] [445 — Check a minute of countdown updates](445-check-a-minute-of-countdown-updates.md)
- [ ] [446 — Record a ten-minute memory profile](446-record-a-ten-minute-memory-profile.md)

## Notes

- **Needs an owner decision:** the measuring tool is `<TO SUPPLY>`; propose one before building.
- L2-052 and L2-053 with a generated 200-offer catalog, plus the 100 ms limits of L2-008.3 and L2-016.6. The memory profile (L2-053.3) is manual.
- Use 002 for the fixture. Repeat the final production measurements after 045.
