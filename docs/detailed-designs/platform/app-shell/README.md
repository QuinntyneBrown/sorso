# App shell, theming, accessibility and responsive layout

## Overview

Every page of sorso sits in one shell. The shell holds the header, navigation, footer and theme, and it sets the rules that make each page usable by keyboard, by screen reader and at every width.

**shell** — parts that stay in place while the route changes

**tab bar** — bottom navigation shown below 768px

**design token** — named value for colour, spacing, type or size in `tokens.css`

**build line** — footer text that names the edition, build revision, schema version and check date

The look is original to sorso. Component styles use tokens and BEM class names, and the site uses no utility CSS framework.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `App` | `app.ts` | Arranges skip link, header, notices, page, footer, tab bar and toasts |
| `routes`, `appConfig` | `app.routes.ts`, `app.config.ts` | Pages, titles and start-up tasks |
| `Header`, `TabBar` | `header/header.ts`, `tab-bar/tab-bar.ts` | The five destinations of `NAVIGATION`, with counts |
| `Footer` | `footer/footer.ts` | Meaning of the name, privacy statement and build line |
| `SkipLink` | `skip-link/skip-link.ts` | First focusable item. Moves to the main content of this view |
| `ThemeToggle`, `ThemeStore` | `theme-toggle/theme-toggle.ts`, `theme/theme-store.ts` | Theme choice and system preference |
| `theme-init.js` | `frontend/public/` | Sets `data-theme` before the first paint |
| `RouteFocus` | `route-focus.ts` | Moves focus to the heading after a route change |
| `NotFound` | `not-found/not-found.ts` | View for an unknown address |

### Rules

- Use Canadian English as the document language. Mark Italian names in navigation, headings, buttons and messages, including live announcements.
- Check each repeated loading effect at normal speed. Limit both the pulse and dial to five seconds. Review opacity and rotation changes for flashes together with the single-entry dialog and water animations.
- Reduced motion also covers the root scroller and decorative pseudo-elements. The count starts at its final value, and sheets and drawers open without their entry animation.
- Give the best buy, each shelf warning, a saved selection, stale prices and loading errors readable labels. A line marks the active page independently of its colour.
- Keep inline source links at least 24px in both dimensions. The main action, filter sheet controls and close buttons have a 44px minimum on phones.
- With increased spacing, the bottle count can move its label to a new line. Reserve room for unit labels and let the phone sort columns size to their words.
- At 500px high or below, scroll the header, filters, table headings, Guide contents and calculation with the page. Slim the bars on a landscape phone. Keep mobile navigation fixed within half the window.
- In forced colours, underline the selected unit, current page and pressed sort or filter in addition to their changing fills. Reserve the outline for keyboard focus.
- Remove an old variable only after tracing its uses through all aliases and theme overrides. A required CSS variable must resolve to a declaration or an Angular style binding.
- Load only controls used by the site. The manual copy textarea keeps its own rules. Count the actual CSS requests before offline preparation at each measured width and compare their compressed bytes with the 30 KB limit.
- The skip link is the first Tab stop. Show it above the header on focus. Activate it to focus the main landmark on this page without changing the route. Keep its top edge below the bar.
- Show only the build revision until a catalog loads. Read the edition, schema and check date from that same catalog on every route, including unknown pages.
- The footer contains the decorative waterline mark, the meaning of sorso, the last catalog check when available, the privacy statement and a separate build line. Let the bar reserve its own safe area. The footer must remain readable at the page end.
- While no theme is stored, follow changes to the device preference. Once the shopper picks a theme, keep it even on a fresh document. Hold the application script to sample the initial canvas and watch the applied theme on each frame through the first render of the theme control.
- The header theme button shows a moon in light mode and a sun in dark mode. Its accessible name states the current theme and the action. Keep the full 44px target and the focus ring visible.
- Use a named radio group for the three units and the shared unit-switch styles. Only the checked option is in the tab sequence. Native arrow navigation and a single change event move the price selection and its announcement together.
- Changing a saved or compared offer updates the number in the corresponding link. At zero omit the number. The mobile label “Lista” keeps “La Mia Lista” in its accessible name.
- Below 768px replace the header navigation with one fixed bottom bar. Keep all five links at least 44px square. Display “Lista” and expose its full Italian label to assistive technology. Reserve the bottom safe area and keep the final footer line reachable.
- At 768px and up use the five named header links. Mark the current route with aria-current and a solid underline. Query strings and fragments do not change the selected page. Expose just one main navigation at the breakpoint.
- Use the shared sorso drawing in the home link. Reserve the unscrolled header height and shrink the sticky bar from 92 to 68px after 24px of scrolling. On phones the header starts at 72px. Give the link one accessible name.
- The app takes its canvas and default text from the design system in each theme. Use the 17px Archivo body style and a shared container with 20px minimum gutters, five percent of the viewport up to 96px, and a 1360px content limit. Earlier component styles may only supply tokens absent from the design system.
- Dismissal restores the control that opened a store overlay on the prices page, including a restored fragment. Following a deal card or navigating to another page transfers focus to the destination heading.
- When the catalog resolves a deal address to an unknown offer, the rendered error heading takes focus and the title reads “Offer not found · sorso”. Returning to that address through browser history does the same.
- The store error view sets “Store not found · sorso” and focuses its own heading when rendered. The return link restores the prices title and focuses the radar heading.
- `Header` navigation shows from 768px and `TabBar` below it. The hidden one is not exposed to assistive technology.
- `routerLinkActive` sets `aria-current="page"`. The counts of `CompareStore` and `ShortlistStore` are part of the link text.
- The theme is the stored choice, else `prefers-color-scheme`. `ThemeStore` follows later system changes only while no choice is stored.
- The page language is `en-CA`. Italian names carry `lang="it"`.
- `prefers-reduced-motion` removes transitions and animations for the whole application.
- Widths change at 576px, 768px, 992px and 1200px. The tokens file names each breakpoint.

### Data and state

`ThemeStore` keeps `light`, `dark` or `null` under `sorso.v1.theme`. `Footer` reads the revision from the `build-revision` meta element that the build writes.

### Failure handling

An unknown path shows `NotFound` inside the shell. When storage is blocked, `theme-init.js` follows the system theme.

### Dependencies

[Device state](../resilience-notices/README.md) stores the theme. [Static build](../../delivery/static-build/README.md) writes the revision and places the theme script.

### Test strategy

`journeys.spec.ts` runs an axe scan and a horizontal scroll check on seven addresses at 360px and 1280px in both themes.

### Not built

- **One heading (`L2-047`).** On `/compare`, `/lista` and `/deal/:id`, the page heading appears together with the heading of `LoadingSkeleton` or `LoadError`. Both use the id `view-title`. The design gives those two components an input that lowers their heading when the page has its own.
- **Design system (`L2-050`).** The app reads `tokens.css` and `components.css` in `frontend/src/styles/`, which hold the earlier look. The design replaces both with the files of the [design system](../../../design-system/README.md).
- **Licence record (`L2-050`).** The fonts have licence files. A recorded manual review of images and copy is `<TO SUPPLY>`.
- Tests shall add widths 320, 576, 768, 992, 1200 and 1440px, text spacing, 200% zoom and a keyboard journey.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-042` | `L1-012` | Theme choice. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-047` | `L1-014` | Keyboard and screen reader operation. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-048` | `L1-014` | Visual accessibility. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-049` | `L1-014` | Motion and language. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-050` | `L1-015` | Original brand and design tokens. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-051` | `L1-015` | Responsive layout. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-059` | `L1-018` | Build and data diagnostics. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-063` | `L1-015` | Page shell and navigation. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

The shell is what the shopper sees on every page; the maintainer uses its build line to trace a report.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The shell is the first part of the application to load. It reads the theme from device storage.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`App` holds the fixed parts, and the router places one page between them.

![C4 component view for the app shell](diagrams/c4-component.png)

### Class structure

The shell components read shared stores and hold no state of their own.

![Class diagram for the app shell](diagrams/class-structure.png)

### Behaviour — move to another page

The router sets the title, and focus follows to the heading. A dossier manages its own focus.

![Sequence diagram: move to another page](diagrams/sequence-navigate.png)

### Behaviour — apply and change the theme

A small script applies the stored theme before the first paint, so no other theme flashes.

![Sequence diagram: apply and change the theme](diagrams/sequence-theme.png)
