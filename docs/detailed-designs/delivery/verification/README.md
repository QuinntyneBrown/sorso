# State verification and traceability

## Overview

A price site earns trust only when each stated behaviour is proven. This feature defines how the tests are arranged, how a test names its requirement, and which states a release shall pass.

**page object** — class that holds every locator and action for the pages

**state group** — set of screen states, A to G, that `L2-057` lists

**trace** — comment `// Traces to: L2-xxx` above an acceptance test

**fixture catalog** — fixed copy of the catalog checked on 2026-12-27

Tests run against the production build and a controlled clock. The result therefore does not depend on the day of the run.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `npm test` | `package.json` | Catalog, unit, build, browser, budget and secret checks in order |
| Unit tests | `frontend/src/app/domain/domain.spec.ts` | Domain functions and `shoppingQuery` |
| Browser tests | `frontend/e2e/journeys.spec.ts` | Journeys, accessibility scans and width checks |
| `Site` | `frontend/e2e/pages/site.page.ts` | The page object |
| Playwright settings | `frontend/playwright.config.ts` | Serves `dist/` through `serve.ts` and sets the Toronto time zone |

### Rules

- `Site.open` installs the test clock before the page loads, at `2026-12-27T12:00:00-05:00` unless a test gives another time.
- `Site.settle` waits for deferred parts and finishes animations. Fixed sleeps are not used.
- `Site.violations` runs axe with the WCAG A and AA rule sets. `Site.overflow` measures horizontal scroll.
- Components are standalone, one folder each, with separate `.ts`, `.html` and `.scss` files. The application has no `NgModule`.
- Domain functions import nothing from Angular, so the unit tests and the catalog tools call them directly.

### State coverage

| Group | Covered now |
|---|---|
| A | Best buy current and none current |
| B | One unit change, filtered, no match |
| C | Dossier without a price |
| D | Calculator valid and invalid; comparison with two offers; page scans of the deal card and blank list |
| E | Guide page scan |
| F | Stale notice, page not found |
| G | One basic answer |

### Failure handling

A failed test keeps a Playwright trace under `test-results/`. A failure in any step of `npm test` stops the steps after it.

### Dependencies

[Static build](../static-build/README.md) supplies the output under test. All other designs name their own missing tests.

### Not built

- **Traces (`L2-058`).** No test has a trace. The design adds the comment to each acceptance test and a script `check-traces.ts` that fails when a criterion has neither a test nor a recorded manual reason.
- **Locators (`L2-057`).** `journeys.spec.ts` holds three role queries. The design moves them into `Site`.
- **Fixture catalog (`L2-057`).** The browser tests read the live catalog, so a price refresh changes their results. The design keeps a fixed copy and serves it through the `--catalog` option of `serve.ts`.
- **State matrix (`L2-057`).** The design adds the missing states of groups A to G at 360px and 1280px in both themes, with a layout check at 768px.
- **Console guard (`L2-059`).** A shared fixture shall fail a test on a console error or warning that the test did not declare.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-057` | `L1-018` | Each group is verified on the production build at 360px and 1280px, in light and dark, with a layout check at 768px. ([L2.md](../../../specs/L2.md) holds the table that goes with this text.) |
| `L2-058` | `L1-018` | Code structure and traceability. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

Verification protects the shopper from a wrong or lapsed price and gives the maintainer one command to run.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The browser tests exercise the output of the build tools through a local static host.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

The specs hold assertions, and `Site` holds the locators. Both run against the served build.

![C4 component view for verification and traceability](diagrams/c4-component.png)

### Class structure

`Site` is the only class of the tests. The trace check is part of the design and is not built.

![Class diagram for verification and traceability](diagrams/class-structure.png)

### Behaviour — verify one state

The clock is fixed before the page opens, and each state is asserted, scanned and measured.

![Sequence diagram: verify one state](diagrams/sequence-journey.png)

### Behaviour — run every check

One command runs the whole chain in order and stops at the first failure.

![Sequence diagram: run every check](diagrams/sequence-npm-test.png)
